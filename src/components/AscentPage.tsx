import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Lock, X } from "lucide-react";

const milestones = [
  { day: 7, title: "Seed", description: "Seven days of fidelity to your future self.", art: "VASTSILENCE I" },
  { day: 15, title: "Rhythm", description: "Discipline shifts from effort into identity.", art: "VASTSILENCE II" },
  { day: 32, title: "Momentum", description: "Resistance softens under consistency.", art: "VASTSILENCE III" },
  { day: 66, title: "Mastery", description: "You stand inside the architecture of habit.", art: "VASTSILENCE IV" },
];

const AscentPage = () => {
  const { user } = useAuth();
  const [selected, setSelected] = useState<any>(null);

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  const streak = (profile as any)?.streak_count ?? 0;

  return (
    <div className="flex-1 pb-24 pt-10 px-4">
      <h2 className="text-highlight text-[32px] text-center font-medium">Your Ascent</h2>
      <p className="text-highlight/40 text-[12px] uppercase tracking-widest text-center mt-2">Milestones Unlocked</p>

      <div className="grid grid-cols-2 gap-4 mt-10">
        {milestones.map((m) => {
          const isUnlocked = streak >= m.day;
          return (
            <button
              key={m.day}
              onClick={() => isUnlocked && setSelected(m)}
              className={`relative aspect-[4/5] rounded-3xl p-4 flex flex-col text-left border transition-all ${
                isUnlocked ? "bg-card border-border shadow-sm" : "bg-card/20 opacity-40 grayscale"
              }`}
            >
              {!isUnlocked && <Lock size={14} className="absolute top-4 right-4 text-highlight/20" />}
              <div className="flex-1 rounded-2xl bg-gradient-to-br from-caramel/10 to-transparent border border-border/50" />
              <div className="mt-3">
                <p className="text-caramel text-[9px] font-bold uppercase tracking-tighter">Day {m.day}</p>
                <p className="text-highlight text-[15px] font-medium">{m.title}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-6" onClick={() => setSelected(null)}>
          <div className="w-full max-w-[340px] bg-card border border-border rounded-[40px] p-8 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="aspect-square rounded-2xl bg-caramel/5 flex items-center justify-center border border-caramel/20">
              <span className="text-caramel text-[10px] tracking-[0.3em] font-bold uppercase">{selected.art}</span>
            </div>
            <h3 className="text-2xl font-medium mt-6 text-highlight">{selected.title}</h3>
            <p className="text-highlight/60 text-sm mt-3 leading-relaxed">{selected.description}</p>
            <button onClick={() => setSelected(null)} className="w-full mt-8 py-4 rounded-full bg-highlight text-background font-bold text-xs tracking-widest">CLOSE</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AscentPage;