export const DEFAULT_THEME = 'cyber';

export function getCurrentTheme() {
  return DEFAULT_THEME;
}

export function useTheme() {
  return { theme: DEFAULT_THEME };
}
