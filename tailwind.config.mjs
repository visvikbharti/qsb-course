/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Phase-space palette: cool paper, ink, one trajectory accent.
        paper: '#f7f8fa',
        card: '#ffffff',
        grid: '#e4e8ee',
        ink: {
          DEFAULT: '#16202b',
          muted: '#5b6b7c',
          faint: '#8b98a7',
        },
        accent: {
          DEFAULT: '#1c4fd8', // trajectory blue
          soft: '#e8eefc',
        },
        nullcline: '#0e7c66', // second curve colour in plots
        unstable: '#b4231f', // unstable fixed points, errors, "what breaks"
        status: {
          draft: '#b0895b',
          ready: '#2c8a4b',
          delivered: '#1c4fd8',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        prose: '46rem',
      },
    },
  },
  plugins: [],
};
