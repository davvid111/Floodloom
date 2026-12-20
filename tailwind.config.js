/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: '#041A28',
        oceanDeep: '#0B2635',
        warm: '#F6F3EB',
        silt: '#A47B56',
        mint: '#9BD9C9',
        teal: '#007870',
        mistText: '#B9C8CD',
        inkMuted: '#4E5D68',
      },
      fontFamily: {
        display: [
          '"Manrope"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Noto Sans SC"',
          '"Hiragino Sans GB"',
          'sans-serif',
        ],
        sans: [
          '"DM Sans"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Noto Sans SC"',
          '"Hiragino Sans GB"',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
