export type Theme = 'light' | 'dark';
export type Mode = Theme | 'system';

export const useThemeStore = defineStore('themeStore', {
  state: () => ({
    mode: 'system' as Mode,
    currentTheme: 'light' as Theme,
  }),
  actions: {
    apply_theme(m: Mode) {
      this.mode = m;
      try { localStorage.setItem('theme', m); } catch { }
    },
    setCurrentTheme(c: Theme) {
      this.currentTheme = c;
    },
  },
})
