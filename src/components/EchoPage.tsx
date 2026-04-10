import { FormEvent, useState } from "react";
import { Check, ChevronDown, HandHeart, Gift } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";
import { useCheckin } from "@/hooks/useCheckin";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const rewardOptions = ["Coffee", "Book", "Gym", "Meal", "Transit"];

const EchoPage = () => {
  const { user } = useAuth();
  const { profile } = useCheckin();
  const queryClient = useQueryClient();
  const [rewardCode, setRewardCode] = useState("");
  const [rewardType, setRewardType] = useState("Coffee");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [note, setNote] = useState("");
  const [isSubmittingRedeem, setIsSubmittingRedeem] = useState(false);
  const [isSubmittingContribute, setIsSubmittingContribute] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSuccessSheet, setShowSuccessSheet] = useState(false);

  // 物理兼容：解决 streak_count 类型错误
  const streak = (profile as any)?.streak_count ?? 0;
  const canRedeem = streak >= 7;

  // 1. 物理兼容：解决 kindness_contributions 表名未定义错误
  const { data: kindnessPoolCount } = useQuery({
    queryKey: ["kindnessPoolCount"],
    queryFn: async () => {
      const { count, error } = await (supabase as any)
        .from("kindness_contributions")
        .select("*", { count: "exact", head: true })
        .eq("is_redeemed", false); 
      if (error) return 0;
      return count ?? 0;
    },
    refetchInterval: 5000,
  });

  const handleRedeemSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!rewardCode.trim() || !canRedeem || !user) return;
    setIsSubmittingRedeem(true);
    
    const { error } = await (supabase as any).from("reward_redemptions").insert({
      user_id: user.id,
      reward_code: rewardCode.trim(),
    });

    setIsSubmittingRedeem(false);
    if (error) {
      toast.error("Exchange failed");
      return;
    }
    toast.success("Exchange initiated");
    setRewardCode("");
  };

  const handleContributeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !description.trim() || !user) {
      toast.error("Please fill in required fields");
      return;
    }

    setIsSubmittingContribute(true);
    
    const { error } = await (supabase as any).from("kindness_contributions").insert({
      user_id: user.id,
      reward_type: rewardType,
      code: code.trim(),
      description: description.trim(),
      encouragement_note: note.trim(),
    });
    
    setIsSubmittingContribute(false);

    if (error) {
      toast.error("Submission failed");
      return;
    }

    setShowSuccessSheet(true);
    setTimeout(() => setShowSuccessSheet(false), 3000);
    
    setCode("");
    setDescription("");
    setNote("");
    queryClient.invalidateQueries({ queryKey: ["kindnessPoolCount"] });
  };

  return (
    <div className="flex-1 pb-32 pt-8 px-2 text-[#555555]">
      <p className="text-[10px] uppercase tracking-[0.2em] mb-12 opacity-30 text-center">
        Kindness Portal
      </p>

      <div className="grid gap-y-12">
        {/* REDEEM SECTION */}
        <section className={`transition-all duration-700 ${!canRedeem ? "opacity-30 grayscale" : "opacity-100"}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Gift size={14} strokeWidth={1.5} />
              <h2 className="text-[11px] uppercase tracking-[0.1em] font-medium">Redeem</h2>
            </div>
            <div className="px-3 py-1 rounded-full border border-[#555555]/10 text-[9px] tracking-[0.1em]">
              POOL: {kindnessPoolCount ?? 0}
            </div>
          </div>
          <p className="text-[12px] tracking-[0.1em] leading-[1.6] mb-8 opacity-60">
            Convert your persistence into rewards. Consistency deserves a ritual.
          </p>
          <form onSubmit={handleRedeemSubmit} className="space-y-4">
            <input
              value={rewardCode}
              onChange={(e) => setRewardCode(e.target.value)}
              placeholder="ENTER REWARD CODE"
              disabled={!canRedeem}
              className="w-full h-[54px] bg-transparent border-b border-[#555555]/10 text-[11px] tracking-[0.1em] outline-none focus:border-[#555555]/40 transition-all placeholder:opacity-20"
            />
            <button
              type="submit"
              disabled={isSubmittingRedeem || !canRedeem}
              className="w-full h-[54px] rounded-full bg-[#555555] text-white text-[10px] tracking-[0.2em] uppercase font-medium disabled:opacity-10 active:scale-[0.98] transition-all"
            >
              {isSubmittingRedeem ? "..." : "Initiate Exchange"}
            </button>
            {!canRedeem && (
              <p className="text-[9px] tracking-[0.1em] text-center opacity-40 italic mt-4 uppercase">
                Locked: Requires 7-Day Streak
              </p>
            )}
          </form>
        </section>

        <div className="h-[1px] w-8 bg-[#555555]/10 mx-auto" />

        {/* CONTRIBUTE SECTION */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <HandHeart size={14} strokeWidth={1.5} />
            <h2 className="text-[11px] uppercase tracking-[0.1em] font-medium">Contribute</h2>
          </div>
          <form className="grid gap-6" onSubmit={handleContributeSubmit}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen((v) => !v)}
                className="w-full h-[54px] border-b border-[#555555]/10 flex items-center justify-between text-[11px] tracking-[0.1em]"
              >
                <span className="opacity-60 uppercase">Type: {rewardType}</span>
                <ChevronDown size={12} className={`opacity-40 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {isDropdownOpen && (
                <div className="absolute z-30 mt-1 w-full bg-[#F9F6F2] border border-[#555555]/5 shadow-2xl rounded-2xl overflow-hidden">
                  {rewardOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => { setRewardType(option); setIsDropdownOpen(false); }}
                      className="w-full h-12 px-6 text-left text-[10px] tracking-[0.1em] hover:bg-[#555555]/5 transition-colors uppercase"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-8">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="VALID CODE" className="bg-transparent border-b border-[#555555]/10 h-[54px] text-[11px] tracking-[0.1em] outline-none placeholder:opacity-20" />
              <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="DESCRIPTION" className="bg-transparent border-b border-[#555555]/10 h-[54px] text-[11px] tracking-[0.1em] outline-none placeholder:opacity-20" />
            </div>
            <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 100))} placeholder="ANONYMOUS NOTE" rows={3} className="bg-transparent border-b border-[#555555]/10 w-full py-4 text-[11px] tracking-[0.1em] leading-[1.6] outline-none resize-none placeholder:opacity-20" />
            <button type="submit" disabled={isSubmittingContribute} className="w-full h-[54px] border border-[#555555] rounded-full text-[10px] tracking-[0.2em] uppercase font-medium hover:bg-[#555555] hover:text-white transition-all active:scale-[0.98]">
              {isSubmittingContribute ? "BREWING..." : "Submit Contribution"}
            </button>
          </form>
        </section>
      </div>

      {showSuccessSheet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F9F6F2]/90 backdrop-blur-md animate-in fade-in duration-500">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full border border-[#555555]/20 flex items-center justify-center mx-auto"><Check size={20} strokeWidth={1} /></div>
            <p className="text-[11px] uppercase tracking-[0.2em]">Gift Delivered</p>
            <p className="text-[10px] opacity-40 tracking-[0.1em]">THE RIPPLE CONTINUES.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EchoPage;