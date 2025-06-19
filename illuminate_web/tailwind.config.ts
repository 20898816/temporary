import type { Config } from "tailwindcss";
import plugin from 'tailwindcss/plugin';
const { 
  ColorfulScrollbar, AnimationDuration,
  AnimationDelay, AnimationIteration,
  heightScreens
} = require('@marthvon/frontail/plugin');

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@marthvon/frontail/**/*.{js,ts,jsx,tsx,mdx,css}",
    "./node_modules/@marthvon/gibbing-headless-ui/dist/**/*.{js,ts,jsx,tsx,mdx,css}",
  ],
  theme: {
    extend: {
      screens: heightScreens,
      colors: {
      "text-grey": "#474747",
      "text-dark": "#2E2E2E",
      "text-night": "#160C28",
      "text-black": "#000411",
      "text-white": "#F4F3EE",
      "text-light": "#F6F7EB",
      "text-linen": "#F3E9DC",
      "text-gold": "#FFEE88",
      "text-yellow": "#F3DE2C", // ++

      "curtin-gold": "#B58C0A",
      "curtin-grey": "#919296", // ++
      "curtin-black": "#3d332B", // ++

      "curtin-gold-alter": "#FFB700",
      auburn: "#A13A2E", // +?
      jasper: "#B5523D",
      "metallic-gold": "#D2B04C", //++
      "brown-sugar": "#C06D41",

      cerulean: "#477998",
      moonstone: "#779FA1",

      "primary": "",
      "secondary": "",
    }
    }
  },
  plugins: [
    plugin(ColorfulScrollbar), 
    plugin(AnimationDuration),
    plugin(AnimationDelay),
    plugin(AnimationIteration),
  ],
};
export default config;
