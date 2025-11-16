import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.background.overlayLight,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.massive,
    marginBottom: spacing.lg,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  address: {
    fontSize: fonts.size.large,
    color: colors.text.primary,
  },
});

