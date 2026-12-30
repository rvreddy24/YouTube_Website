/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg)',
        subtle: 'var(--bg-subtle)',
        surface: 'var(--surface)',
        inset: 'var(--surface-inset)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        ink: 'var(--text)',
        'ink-secondary': 'var(--text-secondary)',
        'ink-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-soft': 'var(--accent-subtle)',
        stat: 'var(--stat-num)',
      },
      boxShadow: {
        token: 'var(--shadow-card)',
        'token-hover': 'var(--shadow-card-hover)',
        'token-sm': 'var(--shadow-sm)',
      },
    },
  },
  plugins: [],
};
