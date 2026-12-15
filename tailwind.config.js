/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#081E2E',
        teal: '#007870',
        paper: '#F4F3EE',
        paperMuted: '#ECEAE2',
        slateMuted: '#4E5D68',
        hairlineLight: '#D9D8D0',
      },
      fontFamily: {
        sans: [
          '"Inter Tight"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        micro: '2px',
      },
    },
  },
  plugins: [],
};
