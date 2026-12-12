import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	content: [
		"pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
    	extend: {
    		screens: {
    			xs: '400px'
    		},
    		fontFamily: {
    			display: ['var(--font-oswald)', 'Oswald', 'Impact', 'sans-serif'],
    			body: ['var(--font-work-sans)', 'Work Sans', 'system-ui', 'sans-serif']
    		},
    		borderWidth: {
    			'3': '3px',
    			'2.5': '2.5px'
    		},
    		boxShadow: {
    			'nb-xs': 'var(--nb-shadow-xs)',
    			'nb-sm': 'var(--nb-shadow-sm)',
    			nb: 'var(--nb-shadow)',
    			'nb-lg': 'var(--nb-shadow-lg)'
    		},
    		colors: {
    			nb: {
    				bg: 'rgb(var(--nb-bg-rgb) / <alpha-value>)',
    				ink: 'rgb(var(--nb-ink-rgb) / <alpha-value>)',
    				primary: 'rgb(var(--nb-primary-rgb) / <alpha-value>)',
    				'primary-deep': 'rgb(var(--nb-primary-deep-rgb) / <alpha-value>)',
    				green: 'rgb(var(--nb-green-rgb) / <alpha-value>)',
    				mint: 'rgb(var(--nb-mint-rgb) / <alpha-value>)',
    				lime: 'rgb(var(--nb-lime-rgb) / <alpha-value>)',
    				peach: 'rgb(var(--nb-peach-rgb) / <alpha-value>)',
    				pink: 'rgb(var(--nb-pink-rgb) / <alpha-value>)',
    				lavender: 'rgb(var(--nb-lavender-rgb) / <alpha-value>)',
    				pop: 'rgb(var(--nb-pop-rgb) / <alpha-value>)',
    				paper: 'rgb(var(--nb-paper-rgb) / <alpha-value>)'
    			},
    			primaryColor: '#3ccf91',
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			}
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		},
    		animation: {
    			shake: 'shake 0.5s ease-in-out',
    			'nb-float': 'nb-float 7s ease-in-out infinite',
    			'nb-spin': 'nb-spin 18s linear infinite',
    			marquee: 'marquee var(--duration) infinite linear',
    			'marquee-vertical': 'marquee-vertical var(--duration) linear infinite'
    		},
    		keyframes: {
    			'nb-float': {
    				'0%, 100%': { transform: 'translateY(0) rotate(var(--nb-rot, 0deg))' },
    				'50%': { transform: 'translateY(-10px) rotate(calc(var(--nb-rot, 0deg) + 8deg))' }
    			},
    			'nb-spin': {
    				from: { transform: 'rotate(0deg)' },
    				to: { transform: 'rotate(360deg)' }
    			},
    			shake: {
    				'0%, 100%': {
    					transform: 'translateX(0)'
    				},
    				'25%': {
    					transform: 'translateX(-2px)'
    				},
    				'50%': {
    					transform: 'translateX(2px)'
    				},
    				'75%': {
    					transform: 'translateX(-2px)'
    				}
    			},
    			marquee: {
    				from: {
    					transform: 'translateX(0)'
    				},
    				to: {
    					transform: 'translateX(calc(-100% - var(--gap)))'
    				}
    			},
    			'marquee-vertical': {
    				from: {
    					transform: 'translateY(0)'
    				},
    				to: {
    					transform: 'translateY(calc(-100% - var(--gap)))'
    				}
    			}
    		}
    	}
    },
	plugins: [require("tailwindcss-animate")],
};
export default config;
