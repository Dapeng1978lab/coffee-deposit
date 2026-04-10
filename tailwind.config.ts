import type { Config } from "tailwindcss";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // --- 系统必须色 (解决 index.css 报错) ---
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        
        // --- 你的品牌色 ---
        body: "hsl(var(--body-text))",
        highlight: "hsl(var(--highlight))",
        caramel: "hsl(var(--accent))",
      },
      keyframes: {
        "pulse-glow": { "0%, 100%": { opacity: "0.08", transform: "scale(1.55)" }, "50%": { opacity: "0.18", transform: "scale(1.68)" } },
        "momentum": { "0%": { opacity: "1", transform: "translateX(-50%) translateY(0)" }, "100%": { opacity: "0", transform: "translateX(-50%) translateY(-40px)" } },
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "momentum": "momentum 1.5s ease-out forwards",
      },
    },
  },
  plugins: [], // 暂时清空插件，确保 100% 编译通过
} satisfies Config;