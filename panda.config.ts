import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ["./src/**/*.{js,jsx,ts,tsx,astro}"],

  // Files to exclude
  exclude: [],

  globalCss: {
    "html, body": {
      fontFamily: "Zen Kaku Gothic New, sans-serif",
    },
  },

  // Useful for theme customization
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          "to": {
            opacity: 1,
          },
        },
      },
      tokens: {
        colors: {
          brand: {
            red: {
              value: "#BB1C35",
            },
          },
        },
      },
    },
  },

  // The output directory for your css system
  outdir: "styled-system",
});
