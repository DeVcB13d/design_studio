export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A1A1A",      // Deep elegant black
                secondary: "#2A2A2A",    // Lighter black
                accent: "#D4AF37",       // Premium Gold
                light: "#F8F8F8",        // Off white
                neutral: "#8C8C8C",      // Muted text
            },
            fontFamily: {
                sans: ['Outfit', 'Inter', 'sans-serif'], // Modern premium fonts
                serif: ['Playfair Display', 'serif'],    // Elegant headings
            },
            animation: {
                'fade-in': 'fadeIn 1s ease-out',
                'slide-up': 'slideUp 0.8s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
