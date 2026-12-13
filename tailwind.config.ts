import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#001F3B",
          900: "#002B4E",
          850: "#003866",
          800: "#004B87",
          750: "#00569C",
          700: "#0064B5",
          600: "#0B77CF",
          500: "#1A8AE5",
          DEFAULT: "#004B87",
        },
        corporate: {
          DEFAULT: "#004B87",
          dark: "#00335E",
          light: "#0064B5",
          subtle: "#FDFCF8",
        },
        forest: {
          900: "#1B5E20",
          800: "#2E7D32",
          DEFAULT: "#2E7D32",
          700: "#388E3C",
          light: "#4CAF50",
          subtle: "#E8F5E9",
        },
        fresh: {
          DEFAULT: "#4CAF50",
          light: "#81C784",
          dark: "#2E7D32",
          subtle: "#E8F5E9",
          50: "#FDFCF8",
          100: "#E8F5E9",
          200: "#C8E6C9",
          300: "#A5D6A7",
          400: "#81C784",
          500: "#4CAF50",
          600: "#43A047",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
        },
        editorial: {
          ivory: "#FDFCF8",
          stone: "#F4F1EA",
          blue: "#004B87",
          green: "#2E7D32",
          ink: "#161616",
          muted: "#4A4A46",
          border: "#E6E2D8",
        },
        surface: {
          white: "#FDFCF8",
          offwhite: "#FDFCF8",
          light: "#F4F1EA",
          border: "#E6E2D8",
          card: "#FFFFFF",
          elevated: "#FFFFFF",
        },
        text: {
          primary: "#161616",
          secondary: "#4A4A46",
          muted: "#6E6D68",
          onDark: "#FDFCF8",
        },
        gold: {
          DEFAULT: "#2E7D32",
          subtle: "#FDFCF8",
        }
      },
      fontFamily: {
        sans: ["'Inter'", "var(--font-geist-sans)", "'Helvetica Neue'", "Arial", "sans-serif"],
        heading: ["'Inter'", "var(--font-geist-sans)", "'Helvetica Neue'", "Arial", "sans-serif"],
        display: ["'Inter'", "var(--font-geist-sans)", "'Helvetica Neue'", "Arial", "sans-serif"],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(0, 75, 135, 0.06), 0 1px 4px -1px rgba(76, 175, 80, 0.04)',
        'soft-md': '0 6px 20px -4px rgba(0, 75, 135, 0.08), 0 2px 8px -2px rgba(76, 175, 80, 0.06)',
        'soft-lg': '0 12px 32px -6px rgba(0, 75, 135, 0.10), 0 4px 12px -3px rgba(76, 175, 80, 0.08)',
        'soft-xl': '0 20px 48px -10px rgba(0, 75, 135, 0.14), 0 8px 24px -6px rgba(76, 175, 80, 0.10)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.25)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
};
export default config;
