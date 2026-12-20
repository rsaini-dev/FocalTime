export const COLOR_THEMES = [
  {
    id: 'light',
    label: 'Light',
    swatch: '#f5f5f0',
    colorScheme: 'light',
  },
  {
    id: 'dark',
    label: 'Dark',
    swatch: '#222925',
    colorScheme: 'dark',
  },
] as const

export type ColorThemeId = (typeof COLOR_THEMES)[number]['id']

type ColorTheme = (typeof COLOR_THEMES)[number]

export function getColorTheme(themeId: string): ColorTheme {
  return COLOR_THEMES.find(({ id }) => id === themeId) ?? COLOR_THEMES[0]
}
