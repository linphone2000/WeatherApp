import { lightColors } from '@/constants/colors';
import { getTypographyStyle } from '@/constants/typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 64,
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    ...getTypographyStyle('base', 'regular', 'normal'),
    color: lightColors.text.secondary,
  },
  errorContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  errorText: {
    color: lightColors.danger,
    textAlign: 'center',
    marginBottom: 8,
    ...getTypographyStyle('base', 'regular', 'normal'),
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: lightColors.primary,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    ...getTypographyStyle('base', 'semibold', 'normal'),
  },
  weatherContainer: {
    gap: 60,
    marginVertical: 'auto',
    alignItems: 'center',
  },
  weatherInfoContainer: {
    alignItems: 'center',
  },
  cityName: {
    ...getTypographyStyle('2xl', 'bold', 'normal'),
    color: lightColors.text.primary,
    marginBottom: 8,
  },
  weatherCondition: {
    ...getTypographyStyle('lg', 'regular', 'normal'),
    color: lightColors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  temperatureContainer: {
    alignItems: 'center',
  },
  temperatureRow: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  temperature: {
    ...getTypographyStyle('7xl', 'bold', 'normal'),
    color: lightColors.text.primary,
    lineHeight: 96,
  },
  degreeSymbol: {
    ...getTypographyStyle('4xl', 'regular', 'normal'),
    color: lightColors.text.primary,
    position: 'absolute',
    top: -8,
    right: -12,
  },
  unitSymbol: {
    ...getTypographyStyle('4xl', 'regular', 'normal'),
    color: lightColors.text.primary,
    position: 'absolute',
    top: -8,
    right: -40,
  },
  minMaxContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 40,
    width: '80%',
  },
  minMaxCard: {
    flex: 1,
    backgroundColor: lightColors.card.background,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: lightColors.card.border,
    alignItems: 'center',
  },
  minMaxLabel: {
    ...getTypographyStyle('sm', 'black', 'normal'),
    color: lightColors.text.secondary,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  minMaxValueContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  minMaxValue: {
    ...getTypographyStyle('2xl', 'bold', 'normal'),
    color: lightColors.text.primary,
  },
  minMaxDegreeSymbol: {
    ...getTypographyStyle('lg', 'regular', 'normal'),
    color: lightColors.text.primary,
    position: 'absolute',
    top: -4,
    right: -8,
  },
  minMaxUnitSymbol: {
    ...getTypographyStyle('lg', 'regular', 'normal'),
    color: lightColors.text.primary,
    position: 'absolute',
    top: -4,
    right: -20,
  },
});
