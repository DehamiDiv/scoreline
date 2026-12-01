import { darkColors, lightColors, ThemeColors } from './colors';
import { borderRadius, spacing, touchTarget } from './spacing';
import { typography } from './typography';

export interface AppTheme {
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  touchTarget: typeof touchTarget;
  typography: typeof typography;
}

export function getTheme(isDark: boolean): AppTheme {
  return {
    isDark,
    colors: isDark ? darkColors : lightColors,
    spacing,
    borderRadius,
    touchTarget,
    typography,
  };
}

export { darkColors, lightColors, spacing, borderRadius, touchTarget, typography };
export type { ThemeColors };
