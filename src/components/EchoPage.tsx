import { FormEvent, useState } from "react";
import { Check, ChevronDown, HandHeart, Gift, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";
import { useCheckin } from "@/hooks/useCheckin";
import { useQuery } from "@tanstack/react-query";

const rewardOptions = ["Coffee", "Book", "Gym", "Meal", "Transit"];

const EchoPage = () => {
  const { user } = useAuth();
  const { profile } = useCheckin();
  const [rewardCode, setRewardCode] = useState("");
  const [rewardType, setRewardType] = useState("Coffee");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [note, setNote] = useState("");
  const [redeemMessage, setRedeemMessage] = useState("");
  const [contributeMessage, setContributeMessage] = useState("");
  const [isSubmittingRedeem, setIsSubmittingRedeem] = useState(false);
  const [isSubmittingContribute, setIsSubmittingContribute] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSuccessSheet, setShowSuccessSheet] = useState(false);
  const streak = profile?.current_streak ?? 0;
  const canRedeem = streak >= 7;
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

  const handleRedeemSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRedeemMessage("");
    if (!rewardCode.trim()) {
      setRedeemMessage("Please enter a reward code.");
      return;
    }
    if (!canRedeem) {
      setRedeemMessage("Redeem unlocks at a 7-day streak.");
      return;
    }

    if (!user) {
      setRedeemMessage("Sign in is required to sync redemption history.");
      return;
    }

    setIsSubmittingRedeem(true);
    const { error } = await supabase.from("reward_redemptions").insert({
      user_id: user.id,
      reward_code: rewardCode.trim(),
    });
    setIsSubmittingRedeem(false);

    if (error) {
      setRedeemMessage("Could not submit. Please try again.");
      return;
    }

    setRedeemMessage("Exchange initiated.");
    setRewardCode("");
  };

  const handleContributeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setContributeMessage("");
    if (!code.trim() || !description.trim() || !note.trim()) {
      setContributeMessage("Please complete all contribution fields.");
      return;
    }

    if (!user) {
      setContributeMessage("Sign in is required to send a contribution.");
      return;
    }

    setIsSubmittingContribute(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    const { error } = await supabase.from("kindness_contributions").insert({
      user_id: user.id,
      reward_type: rewardType,
      code: code.trim(),
      description: description.trim(),
      encouragement_note: note.trim(),
    });
    setIsSubmittingContribute(false);

    if (error) {
      setContributeMessage("Could not submit. Please try again.");
      return;
    }

    setContributeMessage("Contribution sent anonymously.");
    toast.success("Your gift is on its way to a stranger who persists.", {
      style: {
        background: "#4A6B3F",
        color: "#FDF8F0",
        border: "1px solid #4A6B3F",
      },
    });
    setShowSuccessSheet(true);
    setTimeout(() => setShowSuccessSheet(false), 1800);
    setRewardType("Coffee");
    setCode("");
    setDescription("");
    setNote("");
  };

  return (
    <div className="flex-1 pb-24">
      <p className="text-body text-[10px] uppercase tracking-[0.2em] mb-6 opacity-80">
        Kindness Portal
      </p>

      <div className="grid gap-y-6">
        <section className="rounded-2xl bg-card/40 backdrop-blur-[10px] p-5 border border-highlight/10">
          <div className="flex items-center gap-2">
            <Gift size={14} className="text-highlight/80" />
            <p className="text-highlight text-[10px] uppercase tracking-[0.2em]">
              Redeem
            </p>
          </div>
          <p className="text-body/80 text-[10px] tracking-[0.1em] mt-3 leading-relaxed">
            Use your momentum for real-world rewards that reinforce consistency.
          </p>
          <p className="text-body/80 text-[9px] mt-2">
            Echo badge shows Global Kindness Pool ({kindnessPoolCount ?? 10}) and updates with contributions.
          </p>
          {!canRedeem && (
            <p className="text-[#4A6B3F] text-[9px] mt-2">
              Locked: reach a 7-day streak to unlock redeem.
            </p>
          )}

          <form className="mt-4 grid gap-3" onSubmit={handleRedeemSubmit}>
            <label htmlFor="reward-code" className="text-highlight text-[9px] uppercase">
              Code
            </label>
            <input
              id="reward-code"
              value={rewardCode}
              onChange={(e) => setRewardCode(e.target.value)}
              placeholder="Enter Reward Code"
              disabled={!canRedeem}
              className="w-full h-[56px] rounded-xl bg-[#FDF8F0] border border-[#E8DCCC] text-highlight text-[10px] tracking-[0.1em] leading-[1.6] px-4 outline-none placeholder:text-body/70 focus:border-caramel transition-colors disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isSubmittingRedeem || !canRedeem}
              className="w-full h-[56px] rounded-full bg-[#6F4E37] text-[#FDF8F0] hover:opacity-95 transition-colors text-[10px] tracking-[0.1em] leading-[1.6] uppercase px-4 disabled:opacity-60"
            >
              {isSubmittingRedeem ? "Submitting..." : "Initiate Exchange"}
            </button>
            {redeemMessage && <p className="text-body text-[9px]">{redeemMessage}</p>}
          </form>
        </section>

        <section className="rounded-2xl bg-card/40 backdrop-blur-[10px] p-5 border border-highlight/10">
          <div className="flex items-center gap-2">
            <HandHeart size={14} className="text-highlight/80" />
            <p className="text-highlight text-[10px] uppercase tracking-[0.2em]">
              Contribute
            </p>
          </div>
          <p className="text-body/80 text-[10px] tracking-[0.1em] mt-3 leading-relaxed">
            Direct your progress into an act of kindness and keep the cycle moving.
          </p>

          <form className="mt-4 grid gap-3" onSubmit={handleContributeSubmit}>
            <label htmlFor="reward-type" className="text-highlight text-[9px] uppercase">
              Type
            </label>
            <div className="relative">
              <button
                type="button"
                id="reward-type"
                onClick={() => setIsDropdownOpen((v) => !v)}
                className="w-full h-[56px] rounded-xl bg-card border border-[0.5px] border-border text-highlight text-[10px] px-4 flex items-center justify-between"
              >
                <span>{rewardType}</span>
                <ChevronDown size={16} className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {isDropdownOpen && (
                <div className="absolute z-30 mt-2 w-full rounded-xl border border-border bg-card shadow-md overflow-hidden">
                  {rewardOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setRewardType(option);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full h-11 px-4 text-left text-[10px] text-highlight hover:bg-background transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <label htmlFor="contribution-code" className="text-highlight text-[9px] uppercase">
              Code
            </label>
            <input
              id="contribution-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code"
              className="w-full h-[56px] rounded-lg bg-card border border-[0.5px] border-border text-highlight text-[10px] tracking-[0.1em] leading-[1.6] px-4 outline-none placeholder:text-body/70 focus:border-caramel transition-colors"
            />

            <label htmlFor="contribution-description" className="text-highlight text-[9px] uppercase">
              Description
            </label>
            <input
              id="contribution-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="w-full h-[56px] rounded-lg bg-card border border-[0.5px] border-border text-highlight text-[10px] tracking-[0.1em] leading-[1.6] px-4 outline-none placeholder:text-body/70 focus:border-caramel transition-colors"
            />

            <label htmlFor="encouragement-note" className="text-highlight text-[9px] uppercase">
              Anonymous Encouragement Note
            </label>
            <textarea
              id="encouragement-note"
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 100))}
              placeholder="Anonymous Encouragement Note"
              rows={5}
              className="w-full min-h-[140px] rounded-lg bg-card border border-[0.5px] border-border text-highlight text-[10px] tracking-[0.1em] leading-[1.6] px-4 py-3 outline-none placeholder:text-body/70 focus:border-caramel transition-colors resize-none"
            />
            <p className="text-body/70 text-[9px] text-right">{note.length}/100</p>

            <button
              type="submit"
              disabled={isSubmittingContribute}
              className="w-full h-[56px] rounded-xl border border-[#D4A373] text-[#D4A373] bg-transparent hover:bg-[#D4A373]/10 transition-colors text-[10px] tracking-[0.1em] leading-[1.6] uppercase px-4 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isSubmittingContribute ? (
                <>
                  <span className="relative w-4 h-4 rounded-[4px] border border-caramel overflow-hidden">
                    <span className="absolute bottom-0 left-0 right-0 bg-caramel/70 animate-[cupfill_0.9s_ease-in-out_infinite] h-[30%]" />
                  </span>
                  <span>Brewing kindness...</span>
                </>
              ) : (
                "Submit Contribution"
              )}
            </button>
            {contributeMessage && <p className="text-body text-[9px]">{contributeMessage}</p>}
          </form>
        </section>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-body/50">
        <Sparkles size={12} />
        <p className="text-[9px] uppercase tracking-[0.2em]">Small action, wide ripple</p>
      </div>
      <p className="mt-3 text-center text-body/45 text-[8px] tracking-[0.12em]">
        Your gift will be anonymously sent to a persistent stranger.
      </p>

      {showSuccessSheet && (
        <div className="fixed inset-x-0 bottom-16 px-[22px] z-40">
          <div className="w-full max-w-[450px] mx-auto rounded-2xl bg-card border border-border p-4 animate-success-sheet flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#4A6B3F] text-[#FDF8F0] flex items-center justify-center">
              <Check size={16} />
            </div>
            <p className="text-highlight text-[10px]">Gift delivered to the kindness stream.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EchoPage;
