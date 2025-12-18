/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Marine Theme
                ocean: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7', // Primary Brand Color
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e', // Deep Navy
                    950: '#082f49',
                },
                coral: {
                    500: '#f43f5e', // Accent for actions/delete
                },
                sand: {
                    50: '#fdfbf7', // Background
                    100: '#f7f3e8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
