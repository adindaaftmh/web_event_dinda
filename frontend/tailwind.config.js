export default {
    content: [
      "./index.html", 
      "./src/**/*.{js,ts,jsx,tsx}",
      "./pages/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
      "./*.{js,ts,jsx,tsx}"
    ],
    theme: { 
      extend: {
        colors: {
          'cream': {
            100: '#fef7ed',
            200: '#fef3e2',
            300: '#fde8c7',
          }
        }
      } 
    },
    plugins: [],
  }