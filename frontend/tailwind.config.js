export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0C9FD6",
        secondary: "#E2F4FD",
        accent: "#0F4C75"
      },
      boxShadow: {
        card: "0 20px 45px rgba(12, 159, 214, 0.15)"
      },
      fontFamily: {
        sans: ["'Inter'", "sans-serif"]
      }
    },
  },
  plugins: [],
};

