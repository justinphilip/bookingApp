import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: spacing.header.top,
    left: spacing.xxxl,
    right: spacing.xxxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background.overlayLight,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.lg,
  },
  backButton: {
    padding: spacing.sm,
  },
  titleWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    fontSize: fonts.size.xxlarge,
    fontWeight: fonts.weight.semibold,
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
  },
  placeholder: {
    width: spacing.control.square,
  },
});

