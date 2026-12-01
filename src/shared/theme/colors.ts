export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  primaryContrast: string;
  border: string;
  error: string;
  warning: string;
  success: string;
  favourite: string;
  bannerBg: string;
  bannerText: string;
}

export const lightColors: ThemeColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceElevated: '#F1F5F9',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  primary: '#2563EB',
  primaryContrast: '#FFFFFF',
  border: '#E2E8F0',
  error: '#DC2626',
  warning: '#D97706',
  success: '#16A34A',
  favourite: '#EF4444',
  bannerBg: '#FEF3C7',
  bannerText: '#92400E',
};

export const darkColors: ThemeColors = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceElevated: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  primary: '#3B82F6',
  primaryContrast: '#FFFFFF',
  border: '#334155',
  error: '#F87171',
  warning: '#FBBF24',
  success: '#4ADE80',
  favourite: '#F87171',
  bannerBg: '#78350F',
  bannerText: '#FEF3C7',
};
