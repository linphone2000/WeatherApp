import { Platform } from 'react-native';

export const fontWeights = {
  black: '900' as const,
  bold: '700' as const,
  semibold: '600' as const,
  medium: '500' as const,
  regular: '400' as const,
  light: '300' as const,
};

export const letterSpacing = {
  widest: 0.2,
  wider: 0.1,
  tight: -0.025,
  tighter: -0.05,
  normal: 0,
};

export const fontSize = {
  '2xs': 8,
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 36,
  '5xl': 48,
  '6xl': 64,
  '7xl': 72,
};

export const fontFamily = {
  regular: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }) as string,
  medium: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }) as string,
  semibold: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }) as string,
  bold: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
    default: 'System',
  }) as string,
};

export const getTypographyStyle = (
  size: keyof typeof fontSize,
  weight: keyof typeof fontWeights = 'regular',
  tracking: keyof typeof letterSpacing = 'normal',
) => ({
  fontSize: fontSize[size],
  fontWeight: fontWeights[weight],
  letterSpacing: letterSpacing[tracking],
  fontFamily:
    weight === 'bold' || weight === 'black'
      ? fontFamily.bold
      : weight === 'semibold' || weight === 'medium'
      ? fontFamily.medium
      : fontFamily.regular,
});
