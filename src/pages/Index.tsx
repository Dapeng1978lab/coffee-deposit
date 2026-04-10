import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import BottomNav from "@/components/BottomNav";
import BrewPage from "@/components/BrewPage";
import AscentPage from "@/components/AscentPage";
import EchoPage from "@/components/EchoPage";
import ThemeToggle from "@/components/ThemeToggle";
import AuthPage from "@/pages/AuthPage";
import { LogOut } from "lucide-react"; // 加入退出图标

type Tab = "brew" | "ascent" | "echo";
const BYPASS_AUTH_FOR_DEV = false;

const Index = () => {
  // 从 useAuth 中提取 signOut
  const { user, loading, signOut } = useAuth() as any;
  const [tab, setTab] = useState<Tab>("brew");

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-body text-[10px] tracking-[0.2em] uppercase animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!user && !BYPASS_AUTH_FOR_DEV) return <AuthPage />;

  return (
    <div className="min-h-screen bg-background flex flex-col px-[22px]">
      <div className="w-full max-w-[450px] mx-auto flex flex-col flex-1">
        <div className="pt-4 flex justify-between items-center">
          {/* 左侧退出按钮：点击后会强制返回登录页 */}
          <button 
            onClick={() => signOut?.()} 
            className="text-highlight/30 hover:text-highlight transition-colors p-1"
          >
            <LogOut size={18} strokeWidth={1.5} />
          </button>
          <ThemeToggle />
        </div>
        <div key={tab} className="animate-page-switch flex-1">
          {tab === "brew" && <BrewPage />}
          {tab === "ascent" && <AscentPage />}
          {tab === "echo" && <EchoPage />}
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
};

export default Index;