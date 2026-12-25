export type SalTheme = 'teal' | 'sky' | 'night';

export const SAL_THEME_KEY = 'sal-theme';

export interface ThemeOption {
  id: SalTheme;
  name: string;
  emoji: string;
  description: string;
  colors: string[];
}

export const SAL_THEMES: ThemeOption[] = [
  {
    id: 'teal',
    name: 'Teal',
    emoji: '🤍',
    description: 'Teal with soft blue',
    colors: ['#12808a', '#cfe9f0', '#2f6fb3'],
  },
  {
    id: 'sky',
    name: 'Blue',
    emoji: '💙',
    description: 'Clear blue with teal',
    colors: ['#2f6fb3', '#d3e5f7', '#12808a'],
  },
  {
    id: 'night',
    name: 'Night',
    emoji: '🌙',
    description: 'Dark teal, easy on the eyes',
    colors: ['#5cc4cd', '#0a222d', '#7fb0e6'],
  },
];

export function getTheme(): SalTheme {
  const stored = localStorage.getItem(SAL_THEME_KEY);
  return SAL_THEMES.find((theme) => theme.id === stored)?.id ?? 'teal';
}

export function applyTheme(theme: SalTheme): void {
  document.documentElement.dataset.salTheme = theme;
}

export function saveTheme(theme: SalTheme): void {
  localStorage.setItem(SAL_THEME_KEY, theme);
  applyTheme(theme);
}
