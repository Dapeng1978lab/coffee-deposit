import DotRingLogo from "./DotRingLogo";
import { useCheckin } from "@/hooks/useCheckin";

const Header = () => {
  const { profile } = useCheckin();
  const streak = profile?.current_streak ?? 0;

  return (
    <div className="flex flex-col items-center pt-12 pb-6">
      <DotRingLogo size={64} progress={streak} />
      <p className="text-body text-[10px] uppercase tracking-[0.2em] mt-5 opacity-80">
        Current Streak
      </p>
      <h1 className="text-highlight text-3xl font-extrabold tracking-[0.05em] mt-1">
        DAY {streak} <span className="text-highlight/80 font-semibold">/ 66</span>
      </h1>
    </div>
  );
};

export default Header;
