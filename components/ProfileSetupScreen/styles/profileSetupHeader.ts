import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: spacing.massive,
  },
  title: {
    fontSize: fonts.size.hero,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginTop: spacing.xxl,
  },
  subtitle: {
    fontSize: fonts.size.large,
    color: colors.text.secondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

