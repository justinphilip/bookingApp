import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.massive,
  },
  card: {
    flex: 1,
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.massive,
    alignItems: 'center',
  },
  value: {
    fontSize: fonts.size.hero,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
  },
  label: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

