import { useCheckin } from "@/hooks/useCheckin";
import { useEffect, useState } from "react";
import DotRingLogo from "./DotRingLogo";

const MilestoneModal = ({ isOpen, day, onClose }: { isOpen: boolean; day: number; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#555555]/10 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="w-full max-w-[320px] bg-[#F9F6F2] rounded-[32px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-[#555555]/5">
        <div className="text-center text-[#555555]">
          {/* 2D Geometric Seed Line Art */}
          <div className="flex justify-center mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
              <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" />
              <path d="M12 2V22" />
              <path d="M4 12H20" />
            </svg>
          </div>

          <h3 className="text-[10px] uppercase tracking-[0.1em] opacity-40 mb-2">Momentum Unlocked</h3>
          <h2 className="text-[20px] font-medium tracking-[0.1em] mb-4 leading-[1.6]">PHASE {day === 7 ? '01' : '02'} / SEED</h2>
          
          <div className="aspect-[4/5] w-full bg-[#FFFFFF]/50 rounded-2xl mb-8 flex flex-col items-center justify-center border border-[#555555]/5 px-6">
             <div className="w-12 h-[1px] bg-[#555555] opacity-20 mb-4"></div>
             <p className="text-[11px] leading-[1.6] tracking-[0.1em] opacity-60">The first layer of ritual is formed. Consistency is now architecture.</p>
          </div>

          <button 
            onClick={onClose} 
            className="w-full py-4 rounded-full bg-[#463A2F] text-[#F9F6F2] font-medium text-[10px] tracking-[0.2em] transition-transform active:scale-95"
          >
            VIEW GALLERY
          </button>
        </div>
      </div>
    </div>
  );
};

const BrewPage = () => {
  const { canCheckin, checkin, isChecking, profile, checkedInToday } = useCheckin();
  const [displayStreak, setDisplayStreak] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const streak = (profile as any)?.streak_count ?? 0;

  useEffect(() => {
    setDisplayStreak(streak);
    if (streak === 7) setIsModalOpen(true);
  }, [streak]);

  return (
    <div className="flex flex-col flex-1 min-h-0 pt-12 pb-24 px-6 text-[#555555]">
      <div className="flex flex-col items-center">
        <div className="relative w-[220px] h-[220px] flex items-center justify-center">
          <DotRingLogo size={220} progress={displayStreak} pulse={false} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[64px] font-light tracking-[-0.02em] leading-none">{displayStreak}</p>
            <p className="text-[10px] tracking-[0.1em] opacity-30 mt-2">/ 66 DAYS</p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <button
          onClick={() => checkin()}
          disabled={!canCheckin || isChecking}
          className={`w-full h-[58px] rounded-full font-medium uppercase text-[10px] tracking-[0.2em] transition-all duration-500 ${
            checkedInToday 
            ? "bg-transparent border border-[#555555]/20 text-[#555555]/40" 
            : "bg-[#463A2F] text-[#F9F6F2] shadow-lg shadow-[#463A2F]/10"
          }`}
        >
          {isChecking ? "..." : checkedInToday ? "Momentum Secured" : "Commit to Momentum"}
        </button>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-4">
        {[ {v: streak, l: 'Current'}, {v: streak, l: 'Best'}, {v: streak, l: 'Total'} ].map((item, i) => (
          <div key={i} className="flex flex-col items-center border-l border-[#555555]/5 first:border-none">
            <p className="text-[20px] font-medium mb-1">{item.v}</p>
            <p className="text-[8px] uppercase tracking-[0.1em] opacity-30">{item.l}</p>
          </div>
        ))}
      </div>

      <MilestoneModal isOpen={isModalOpen} day={streak} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default BrewPage;