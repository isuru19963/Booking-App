export const brand = {
  primary: '#7C5CFC',
  primaryDark: '#6D28D9',
  primaryLight: '#EDE9FE',
  gradientStart: '#A78BFA',
  gradientEnd: '#7C5CFC',
  accent: '#1F2937',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
};

export type ThemeColors = {
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryMuted: string;
  tabBar: string;
  tabBarBorder: string;
  disabled: string;
  slotAvailable: string;
  slotBooked: string;
  overlay: string;
  header: string;
};

export const lightColors: ThemeColors = {
  background: '#FAFAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#F0F0F5',
  primary: brand.primary,
  primaryMuted: brand.primaryLight,
  tabBar: '#FFFFFF',
  tabBarBorder: '#F0F0F5',
  disabled: '#D1D5DB',
  slotAvailable: '#F5F3FF',
  slotBooked: '#F3F4F6',
  overlay: 'rgba(26, 26, 46, 0.5)',
  header: '#FFFFFF',
};

export const darkColors: ThemeColors = {
  background: '#12121A',
  surface: '#1E1E2A',
  card: '#252532',
  text: '#F9FAFB',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  border: '#374151',
  primary: '#A78BFA',
  primaryMuted: '#3B2D6B',
  tabBar: '#1E1E2A',
  tabBarBorder: '#374151',
  disabled: '#4B5563',
  slotAvailable: '#3B2D6B',
  slotBooked: '#1F2937',
  overlay: 'rgba(0, 0, 0, 0.6)',
  header: '#1E1E2A',
};
