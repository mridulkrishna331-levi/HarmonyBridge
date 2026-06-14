// client/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // HarmonyBridge brand palette — deep music-studio feel
        primary: "#7C3AED",    // electric violet
        accent: "#06B6D4",     // cyan
        dark: "#0F0A1E",       // near-black with purple tint
        surface: "#1A1130",    // card backgrounds
        muted: "#4B4565",      // secondary text
      },
      fontFamily: {
        display: ["'Inter'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
