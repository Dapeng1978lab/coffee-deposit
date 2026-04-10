import { Coffee, TrendingUp, Radio } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

type Tab = "brew" | "ascent" | "echo";

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: typeof Coffee }[] = [
  { id: "brew", label: "BREW", icon: Coffee },
  { id: "ascent", label: "ASCENT", icon: TrendingUp },
  { id: "echo", label: "ECHO", icon: Radio },
];

const BottomNav = ({ active, onChange }: BottomNavProps) => {
  const { data: kindnessPoolCount } = useQuery({
    queryKey: ["kindnessPoolCount"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("kindness_contributions")
        .select("*", { count: "exact", head: true });
      if (error) return 10;
      return count ?? 10;
    },
  });

  return (
    <nav className="fixed bottom-0 left-0 right-0 backdrop-blur-[10px] bg-background/95 border-t border-border/70">
      <div className="flex justify-around items-center h-16 max-w-[450px] mx-auto px-[22px]">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`w-[52px] h-[42px] rounded-md flex flex-col items-center justify-center gap-0.5 transition-all duration-300 ${
              active === id ? "border border-caramel/70 bg-card/50" : "opacity-65"
            }`}
          >
            <div className="relative">
              <Icon
                size={18}
                strokeWidth={1}
                className={active === id ? "text-highlight" : "text-highlight/70"}
              />
              {id === "echo" && (
                <span className="absolute -top-2.5 -right-4 min-w-[18px] h-[14px] px-1 rounded-full bg-[#D4A373] text-white text-[8px] leading-none flex items-center justify-center">
                  {kindnessPoolCount ?? 10}
                </span>
              )}
            </div>
            <span
              className={`text-[8px] tracking-[0.12em] font-medium ${
                active === id ? "text-highlight" : "text-highlight/75"
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
