import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.massive,
    gap: spacing.lg,
    marginBottom: spacing.massive,
  },
  display: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  icon: {
    marginRight: spacing.sm,
  },
  addressText: {
    flex: 1,
    fontSize: fonts.size.large,
    color: colors.text.primary,
  },
  placeholder: {
    flex: 1,
    fontSize: fonts.size.large,
    color: colors.text.placeholder,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: spacing.borderRadius.large,
    paddingVertical: spacing.button.padding,
  },
  mapButtonText: {
    fontSize: fonts.size.large,
    color: colors.white,
    fontWeight: fonts.weight.semibold,
  },
  coordinates: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  coordinatesText: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
  },
});

