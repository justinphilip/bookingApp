import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  section: {
    marginBottom: spacing.massive,
  },
  title: {
    fontSize: fonts.size.xxlarge,
    fontWeight: fonts.weight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
});

