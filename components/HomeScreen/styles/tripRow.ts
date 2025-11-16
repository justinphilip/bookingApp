import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.xxl,
    marginBottom: spacing.md,
    gap: spacing.lg,
  },
  iconWrapper: {
    width: spacing.control.square,
    height: spacing.control.square,
    borderRadius: spacing.borderRadius.large,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentIcon: {
    backgroundColor: colors.schedule.working,
  },
  details: {
    flex: 1,
  },
  route: {
    fontSize: fonts.size.large,
    color: colors.text.primary,
    fontWeight: fonts.weight.semibold,
  },
  meta: {
    fontSize: fonts.size.medium,
    color: colors.text.placeholder,
    marginTop: spacing.xs,
  },
  kms: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
    fontWeight: fonts.weight.semibold,
  },
});

