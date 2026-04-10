import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";

const ThemeToggle = () => {
  const { theme = "system", setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1 rounded-full border border-border bg-card/80 px-1 py-1">
      <button
        type="button"
        onClick={() => setTheme("light")}
        className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
          theme === "light" ? "bg-caramel/30 text-highlight" : "text-body"
        }`}
        aria-label="Use light mode"
      >
        <Sun size={14} />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
          theme === "dark" ? "bg-caramel/30 text-caramel" : "text-body"
        }`}
        aria-label="Use dark mode"
      >
        <Moon size={14} />
      </button>
      <button
        type="button"
        onClick={() => setTheme("system")}
        className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
          theme === "system" ? "bg-caramel/30 text-highlight" : "text-body"
        }`}
        aria-label="Use system mode"
      >
        <Monitor size={14} />
      </button>
    </div>
  );
};

export default ThemeToggle;
