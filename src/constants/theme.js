export const COLORS = {
  // Backgrounds — warm cream
  bg: '#F8F5F1',
  bgCard: '#FFFFFF',
  bgCardLight: '#F2EDE7',
  bgElevated: '#FFFFFF',

  // Accent — sage green
  accent: '#7B8E6D',
  accentSoft: 'rgba(123, 142, 109, 0.08)',
  accentMuted: 'rgba(123, 142, 109, 0.15)',

  // Warm secondary
  warm: '#C4886B',

  // Text — warm browns
  textPrimary: '#2D2A26',
  textSecondary: '#7A756E',
  textTertiary: '#B5AFA7',

  // Borders — soft warm
  border: '#EDE8E0',
  borderSubtle: '#F2EDE7',

  // Overlay
  overlay: 'rgba(45, 42, 38, 0.5)',

  // Status — natural
  good: '#7B8E6D',
  warning: '#C4A35A',
  low: '#C47A5A',
};

export const NUTRIENT_COLORS = {
  iron: '#B8937A',
  calcium: '#C4B99A',
  vitaminC: '#D4A84B',
  vitaminB12: '#C48A8A',
  potassium: '#7B8E6D',
  magnesium: '#7A9EB0',
  fiber: '#9B9A6D',
  vitaminD: '#D4B88C',
  zinc: '#A89B8C',
};

export const NUTRIENT_COLORS_DIM = {
  iron: 'rgba(184, 147, 122, 0.10)',
  calcium: 'rgba(196, 185, 154, 0.10)',
  vitaminC: 'rgba(212, 168, 75, 0.10)',
  vitaminB12: 'rgba(196, 138, 138, 0.10)',
  potassium: 'rgba(123, 142, 109, 0.10)',
  magnesium: 'rgba(122, 158, 176, 0.10)',
  fiber: 'rgba(155, 154, 109, 0.10)',
  vitaminD: 'rgba(212, 184, 140, 0.10)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT = {
  // DM Sans — full weight scale
  // Light (300) → large display numbers, elegant at big sizes
  // Regular (400) → body text, descriptions
  // Medium (500) → labels, captions, small emphasis
  // SemiBold (600) → sub-headings, food names, mid-level emphasis
  // Bold (700) → headings, titles, primary emphasis
  light: { fontFamily: 'DMSans_300Light' },
  regular: { fontFamily: 'DMSans_400Regular' },
  medium: { fontFamily: 'DMSans_500Medium' },
  semibold: { fontFamily: 'DMSans_600SemiBold' },
  bold: { fontFamily: 'DMSans_700Bold' },

  sizes: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 17,
    xl: 22,
    xxl: 28,
    hero: 34,
    display: 48,
  },
  tracking: {
    tight: -0.5,
    normal: 0,
    wide: 0.8,
    ultraWide: 2.5,
  },
};

export const SHADOW = {
  card: {
    shadowColor: '#2D2A26',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  elevated: {
    shadowColor: '#2D2A26',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 24,
    elevation: 6,
  },
  button: {
    shadowColor: '#5A6D4F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.20,
    shadowRadius: 14,
    elevation: 4,
  },
};
