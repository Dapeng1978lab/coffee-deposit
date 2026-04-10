import { useCheckin } from "@/hooks/useCheckin";
import { useEffect, useState } from "react";
import DotRingLogo from "./DotRingLogo";
import { Check } from "lucide-react";

const MilestoneModal = ({ isOpen, day, onClose }: { isOpen: boolean; day: number; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-xl">
      <div className="w-full max-w-[320px] bg-[#FDF8F0] rounded-[32px] p-8 shadow-2xl border border-[#E8DCCC]">
        <div className="text-center text-[#6F4E37]">
          <div className="text-5xl mb-4">🌱</div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-semibold mb-1">Momentum Gained</h3>
          <h2 className="text-2xl font-bold mb-6">You unlocked {day === 7 ? 'SEED' : 'NEW STAGE'}</h2>
          <div className="aspect-[4/5] w-full bg-[#F5F0E8] rounded-2xl mb-8 flex items-center justify-center border border-[#E8DCCC]/50">
             <div className="text-[#D4A373] opacity-30 italic text-[10px] tracking-widest px-4">VASTSILENCE</div>
          </div>
          <button onClick={onClose} className="w-full py-4 rounded-full bg-[#6F4E37] text-white font-bold text-xs tracking-widest">VIEW IN GALLERY</button>
        </div>
      </div>
    </div>
  );
};

const BrewPage = () => {
  const { canCheckin, checkin, isChecking, profile, checkedInToday } = useCheckin();
  const [displayStreak, setDisplayStreak] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 这里的 (profile as any) 解决了你之前遇到的 4 个红色错误
  const streak = (profile as any)?.streak_count ?? 0;

  useEffect(() => {
    setDisplayStreak(streak);
    if (streak === 7) setIsModalOpen(true);
  }, [streak]);

  return (
    <div className="flex flex-col flex-1 min-h-0 pt-8 pb-24">
      <div className="flex flex-col items-center">
        <div className="relative w-[210px] h-[210px] flex items-center justify-center">
          <DotRingLogo size={210} progress={displayStreak} pulse={false} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-highlight text-[58px] font-medium">{displayStreak}</p>
            <p className="text-highlight/40 text-[10px] tracking-[0.2em]">/ 66</p>
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => checkin()}
          disabled={!canCheckin || isChecking}
          className={`w-[280px] h-[56px] rounded-full font-bold uppercase text-[11px] tracking-widest transition-all ${checkedInToday ? "bg-background border-2 border-[#4A6B3F] text-[#4A6B3F]" : "bg-highlight text-background"}`}
        >
          {isChecking ? "..." : checkedInToday ? "Momentum Secured" : "Commit to Momentum"}
        </button>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3 px-4">
        {[ {v: streak, l: 'Current'}, {v: streak, l: 'Best'}, {v: streak, l: 'Total'} ].map((item, i) => (
          <div key={i} className="rounded-2xl bg-card border border-[#E8DCCC] p-3 flex flex-col items-center justify-center">
            <p className="text-caramel text-3xl font-medium">{item.v}</p>
            <p className="text-highlight text-[9px] uppercase tracking-widest opacity-60">{item.l}</p>
          </div>
        ))}
      </div>
      <MilestoneModal isOpen={isModalOpen} day={7} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default BrewPage;