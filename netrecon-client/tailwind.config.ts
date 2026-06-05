import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg:       '#0a0a0f',
          surface:  '#0f0f1a',
          elevated: '#141428',
          border:   '#1e1e3a',
          dim:      '#252545',
        },
        cyber: {
          cyan:      '#00d4ff',
          cyanDim:   '#00d4ff22',
          green:     '#00ff88',
          greenDim:  '#00ff8822',
          amber:     '#ffaa00',
          amberDim:  '#ffaa0022',
          red:       '#ff3333',
          redDim:    '#ff333322',
          purple:    '#9b59ff',
          purpleDim: '#9b59ff22',
        },
        text: {
          primary:   '#e8e8ff',
          secondary: '#8888aa',
          muted:     '#444466',
          code:      '#00d4ff',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
      },
    },
  },
  plugins: [],
}

export default config
