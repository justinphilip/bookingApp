import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.xxxl,
    marginBottom: spacing.massive,
  },
  label: {
    fontSize: fonts.size.medium,
    color: colors.text.placeholder,
  },
  value: {
    fontSize: fonts.size.hero,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginTop: spacing.sm,
  },
  meta: {
    fontSize: fonts.size.medium,
    color: colors.text.placeholder,
    marginTop: spacing.xs,
  },
});

