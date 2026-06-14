export const theme = {
  colors: {
    background: '#f6f2ea',
    surface: '#ffffff',
    text: '#2b2118',
    textMuted: '#7a6f63',
    primary: '#a4392f',
    primaryDark: '#7e2b23',
    accent: '#c9a227',
    navBackground: '#2b2118',
    navText: '#f6f2ea',
    border: '#e3dccf',
    success: '#3f8f4f',
    successSoft: '#e0f2e3',
    warning: '#d99a26',
    warningSoft: '#fcf0d8',
    danger: '#b3402f',
  },
  maxWidth: '1100px',
  navWidthExpanded: '220px',
  navWidthCollapsed: '60px',
  headerHeight: '92px',
  headerHeightMobile: '64px',
} as const;

export type AppTheme = typeof theme;

/** Media query helpers - mobile-first breakpoints. */
export const device = {
  /** Phones */
  mobile: '@media (max-width: 600px)',
  /** Tablets and below */
  tablet: '@media (max-width: 900px)',
  /** Anything above tablet */
  desktop: '@media (min-width: 901px)',
} as const;
