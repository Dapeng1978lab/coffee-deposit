import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCheckin = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isChecking, setIsChecking] = useState(false);

  // 1. 获取用户信息
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id) 
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  // 2. 逻辑判断：今天是否已经打卡
  const checkedInToday = profile && (profile as any).last_deposit_date
    ? new Date((profile as any).last_deposit_date).toDateString() === new Date().toDateString()
    : false;

  // 3. 执行打卡动作
  const checkinMutation = useMutation({
    mutationFn: async () => {
      if (!user || !profile || checkedInToday) return;
      setIsChecking(true);

      const currentStreak = (profile as any).streak_count || 0;
      const newStreak = currentStreak + 1;
      
      const { error } = await supabase
        .from("profiles")
        .update({ 
          streak_count: newStreak,
          last_deposit_date: new Date().toISOString()
        } as any)
        .eq("id", user.id);

      if (error) throw error;
      return newStreak;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });
      toast.success("Momentum Secured!");
      setIsChecking(false);
    },
    onError: (err) => {
      console.error(err);
      toast.error("Failed to update momentum");
      setIsChecking(false);
    }
  });

  return {
    profile,
    isLoading: profileLoading,
    isChecking,
    checkin: checkinMutation.mutate,
    // 只有登录了、没在加载、没在提交、且今天还没打过卡，才能点击
    canCheckin: !!user && !profileLoading && !isChecking && !checkedInToday,
    checkedInToday 
  };
};