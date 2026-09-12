import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { lime: "#B6FF00", ink: "#050505", graphite: "#111111", panel: "#1A1A1A", border: "#27272A" } } },
  plugins: []
} satisfies Config;
