import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const AuthPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) setError(error.message);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-[22px]">
      <h1 className="text-highlight text-lg tracking-[0.2em] font-semibold mb-8">
        COFFEEDEPOSIT
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-[320px] flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-card/30 backdrop-blur-[10px] text-highlight text-sm tracking-wider px-4 py-3 rounded-lg outline-none placeholder:text-body/50"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-card/30 backdrop-blur-[10px] text-highlight text-sm tracking-wider px-4 py-3 rounded-lg outline-none placeholder:text-body/50"
        />
        {error && (
          <p className="text-destructive text-[10px] tracking-wider">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-highlight/10 text-highlight text-[11px] uppercase tracking-[0.2em] py-3 rounded-lg transition-colors hover:bg-highlight/20 disabled:opacity-40"
        >
          {loading ? "..." : isSignUp ? "Sign Up" : "Sign In"}
        </button>
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-body text-[10px] tracking-[0.15em] mt-2"
        >
          {isSignUp ? "Already have an account? Sign in" : "Need an account? Sign up"}
        </button>
      </form>
    </div>
  );
};

export default AuthPage;
