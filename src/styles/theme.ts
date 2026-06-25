export const colors = {
  primary: '#0e1e46',
  primaryDark: '#0a1635',
  secondary: '#6b7280',
  background: '#f5f6f8',
  surface: '#ffffff',
  text: '#0e1e46',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
  primaryMuted: '#e8ebf2',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

export const theme = {
  colors,
  spacing,
  typography,
} as const;

export type Theme = typeof theme;
