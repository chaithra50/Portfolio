export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "var(--bg)", card: "var(--card)", ink: "var(--ink)", muted: "var(--muted)", line: "var(--line)", cyan: "var(--a)", violet: "var(--b)" },
    fontFamily: { display: ["Bricolage Grotesque", "sans-serif"], sans: ["DM Sans", "system-ui", "sans-serif"] }
  } },
  plugins: []
};
