/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0B132B",
          fg: "#F2F4F7",
          // accent: "#F28705",
          // muted: "#97A3B6",
          // surface: "#111827",
           accent: "#FFD60A",   // button/CTA color
        muted: "#9CA3AF",    // subtle text
        surface: "#0B132B",  // background surface
        },
      },
      boxShadow: { soft: "0 10px 30px rgba(0,0,0,0.15)" },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
