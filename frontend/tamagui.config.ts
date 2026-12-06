import { createTamagui, createTokens } from 'tamagui';
import { shorthands } from '@tamagui/shorthands';
import { createAnimations } from '@tamagui/animations-react-native';

/**
 * El Boton Design System: "Lavender & Plum"
 *
 * Lavender Mist (#ECE0FF) is the canvas, Deep Plum (#330252) is all writing,
 * and Orchid Pop (#F1B8FF) is reserved for buttons and the selected state.
 * See styleguide/ for the full guide.
 */

const animations = createAnimations({
  fast: {
    type: 'spring',
    damping: 22,
    stiffness: 300,
    mass: 0.9,
  },
  medium: {
    type: 'spring',
    damping: 18,
    stiffness: 180,
  },
  slow: {
    type: 'spring',
    damping: 14,
    stiffness: 120,
  },
  precise: {
    type: 'spring',
    damping: 26,
    stiffness: 400,
    mass: 0.8,
  },
  pulse: {
    type: 'timing',
    duration: 2000,
  },
});

const tokens = createTokens({
  size: {
    0: 0,
    0.5: 2,
    1: 4,
    1.5: 6,
    2: 8,
    2.5: 10,
    3: 12,
    3.5: 14,
    4: 16,
    4.5: 18,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 44,
    12: 48,
    13: 52,
    14: 56,
    15: 60,
    16: 64,
    17: 68,
    18: 72,
    19: 76,
    20: 80,
    true: 16,
  },
  space: {
    0: 0,
    0.5: 2,
    1: 4,
    1.5: 6,
    2: 8,
    2.5: 10,
    3: 12,
    3.5: 14,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 44,
    12: 48,
    14: 56,
    16: 64,
    20: 80,
    true: 16,
    '-0.5': -2,
    '-1': -4,
    '-1.5': -6,
    '-2': -8,
    '-2.5': -10,
    '-3': -12,
    '-4': -16,
    '-5': -20,
    '-6': -24,
  },
  radius: {
    0: 0,
    1: 3,
    2: 6,
    3: 9,
    4: 12,
    5: 16,
    6: 20,
    7: 24,
    8: 28,
    9: 32,
    10: 9999,
    true: 9,
  },
  zIndex: {
    0: 0,
    1: 100,
    2: 200,
    3: 300,
    4: 400,
    5: 500,
  },
  color: {
    // === BACKGROUNDS (Lavender Mist canvas) ===
    bgDeep: '#ECE0FF',
    bgPrimary: '#ECE0FF',
    bgElevated: '#F7F1FF',
    bgCard: '#F7F1FF',
    bgCardHover: '#FDFAFF',
    bgInput: '#FFFFFF',
    bgOverlay: 'rgba(51, 2, 82, 0.55)',

    // === BUTTON (Orchid Pop: fills for buttons and the selected state) ===
    // Always paired with a 2px Deep Plum border. Orchid on lavender is only
    // 1.3:1, so the outline is what makes it visible.
    button: '#F1B8FF',
    buttonHover: '#E79BF7',
    buttonPress: '#DB82EE',
    ink: '#330252',

    // === ACCENT (Link Plum: icons, links, accents on lavender) ===
    signal: '#5B1A8A',
    signalBright: '#7A2FB0',
    signalCore: '#4A1475',
    signalDark: '#3F0F66',
    signalMuted: '#CDB4EA',
    signalGlow: '#F1B8FF',
    signalSubtle: 'rgba(241, 184, 255, 0.35)',
    signalBorder: 'rgba(91, 26, 138, 0.30)',

    // === EMERGENCY (no longer red: Deep Plum + Orchid carry the alert) ===
    emergency: '#330252',
    emergencyBright: '#5B1A8A',
    emergencyDark: '#1F0133',
    emergencySubtle: 'rgba(241, 184, 255, 0.55)',
    emergencyBorder: '#330252',

    // === ERROR (form errors and destructive actions, AA on lavender) ===
    error: '#B3261E',
    errorSubtle: 'rgba(179, 38, 30, 0.10)',
    errorBorder: '#B3261E',

    // === SAGE (success/safe states, AA on lavender) ===
    sage: '#1F6B3A',
    sageBright: '#2E8B57',
    sageDark: '#14502A',
    sageMuted: '#D6F0DF',
    sageSubtle: 'rgba(31, 107, 58, 0.12)',

    // === AMBER (warning/caution, AA on lavender) ===
    amber: '#8A5A00',
    amberBright: '#A86F00',
    amberDark: '#6B4500',
    amberMuted: '#FCEBC5',
    amberSubtle: 'rgba(138, 90, 0, 0.10)',
    warning: '#8A5A00',

    // === TEXT (Deep Plum) ===
    textPrimary: '#330252',
    textSecondary: '#4D2C66',
    textTertiary: '#6B4A85',
    textDisabled: '#9B86AE',
    textInverse: '#ECE0FF',

    // === BORDERS ===
    borderSubtle: '#CDB4EA',
    borderDefault: '#A98BC9',
    borderStrong: '#6B4A85',
    borderFocus: '#330252',

    // === UTILITY ===
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',

    // === STATUS ===
    statusActive: '#330252',
    statusSafe: '#1F6B3A',
    statusWarning: '#8A5A00',
    statusMuted: '#6B4A85',
  },
});

const lavenderLight = {
  // Backgrounds
  background: tokens.color.bgPrimary,
  backgroundHover: tokens.color.bgElevated,
  backgroundPress: tokens.color.bgCard,
  backgroundFocus: tokens.color.bgCard,
  backgroundStrong: tokens.color.bgDeep,
  backgroundTransparent: 'transparent',

  // Text
  color: tokens.color.textPrimary,
  colorHover: tokens.color.textPrimary,
  colorPress: tokens.color.textSecondary,
  colorFocus: tokens.color.textPrimary,
  colorTransparent: 'transparent',

  // Borders
  borderColor: tokens.color.borderSubtle,
  borderColorHover: tokens.color.borderDefault,
  borderColorFocus: tokens.color.borderFocus,
  borderColorPress: tokens.color.borderDefault,

  // Placeholder
  placeholderColor: tokens.color.textTertiary,

  // Semantic mappings
  blue1: tokens.color.sage,
  blue2: tokens.color.sageMuted,
  green1: tokens.color.sage,
  green2: tokens.color.sageMuted,
  red1: tokens.color.emergency,
  red2: tokens.color.emergencyDark,
  yellow1: tokens.color.amber,
  yellow2: tokens.color.amberMuted,

  // Shadows
  shadowColor: tokens.color.black,
  shadowColorHover: tokens.color.black,
  shadowColorPress: tokens.color.black,
  shadowColorFocus: tokens.color.ink,
};

export const config = createTamagui({
  animations,
  defaultTheme: 'light',
  shouldAddPrefersColorThemes: false,
  themeClassNameOnRoot: false,
  shorthands,
  fonts: {
    heading: {
      family: 'System',
      weight: {
        1: '400',
        2: '500',
        3: '600',
        4: '700',
        5: '800',
        6: '900',
      },
      size: {
        1: 11,
        2: 12,
        3: 13,
        4: 14,
        5: 16,
        6: 18,
        7: 20,
        8: 24,
        9: 30,
        10: 36,
        11: 44,
        12: 56,
      },
      lineHeight: {
        1: 14,
        2: 16,
        3: 18,
        4: 20,
        5: 22,
        6: 24,
        7: 28,
        8: 32,
        9: 38,
        10: 44,
        11: 52,
        12: 64,
      },
      letterSpacing: {
        1: 0,
        2: 0,
        3: 0,
        4: -0.2,
        5: -0.3,
        6: -0.4,
        7: -0.5,
        8: -0.6,
        9: -0.8,
        10: -1,
        11: -1.2,
        12: -1.5,
      },
    },
    body: {
      family: 'System',
      weight: {
        1: '400',
        2: '500',
        3: '600',
        4: '700',
      },
      size: {
        1: 11,
        2: 12,
        3: 13,
        4: 14,
        5: 15,
        6: 16,
        7: 18,
        8: 20,
      },
      lineHeight: {
        1: 16,
        2: 18,
        3: 20,
        4: 22,
        5: 24,
        6: 26,
        7: 28,
        8: 32,
      },
      letterSpacing: {
        1: 0.2,
        2: 0.1,
        3: 0,
        4: 0,
        5: -0.1,
        6: -0.2,
        7: -0.3,
        8: -0.4,
      },
    },
    mono: {
      family: 'SpaceMono',
      weight: {
        1: '400',
      },
      size: {
        1: 11,
        2: 12,
        3: 13,
        4: 14,
        5: 15,
      },
      lineHeight: {
        1: 16,
        2: 18,
        3: 20,
        4: 22,
        5: 24,
      },
      letterSpacing: {
        1: 0.5,
        2: 0.5,
        3: 0.5,
        4: 0.5,
        5: 0.5,
      },
    },
  },
  tokens,
  themes: {
    light: lavenderLight,
  },
  media: {
    xs: { maxWidth: 660 },
    sm: { maxWidth: 800 },
    md: { maxWidth: 1020 },
    lg: { maxWidth: 1280 },
    xl: { maxWidth: 1420 },
    xxl: { maxWidth: 1600 },
    short: { maxHeight: 820 },
    tall: { minHeight: 820 },
    hoverNone: { hover: 'none' },
    pointerCoarse: { pointer: 'coarse' },
  },
});

export type AppConfig = typeof config;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}
