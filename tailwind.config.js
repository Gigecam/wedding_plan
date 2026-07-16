/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
    },
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF6F0",
          200: "#F2EBE0",
          300: "#E8DCCB",
        },
        blush: {
          100: "#F4DDD6",
          200: "#E8C4B8",
          300: "#D9A89A",
          400: "#C68B7A",
        },
        sage: {
          100: "#D4DCCE",
          200: "#A8B5A0",
          300: "#8A9A80",
          400: "#6B7A60",
        },
        gold: {
          100: "#EADFC4",
          200: "#DCC594",
          300: "#C9A96E",
          400: "#B08E4E",
        },
        ink: {
          700: "#5A6358",
          800: "#4A5345",
          900: "#3A4A3F",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif SC"', "serif"],
        serif: ['"Noto Serif SC"', "serif"],
        num: ['"Fraunces"', '"Cormorant Garamond"', "serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(58, 74, 63, 0.18)",
        card: "0 12px 40px -16px rgba(58, 74, 63, 0.22)",
        glow: "0 0 60px -10px rgba(201, 169, 110, 0.45)",
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(circle at 20% 20%, rgba(232,196,184,0.10), transparent 40%), radial-gradient(circle at 80% 0%, rgba(168,181,160,0.10), transparent 45%), radial-gradient(circle at 50% 100%, rgba(201,169,110,0.08), transparent 50%)",
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        flipDown: {
          "0%": { transform: "rotateX(0deg)" },
          "100%": { transform: "rotateX(180deg)" },
        },
      },
      animation: {
        floatUp: "floatUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
