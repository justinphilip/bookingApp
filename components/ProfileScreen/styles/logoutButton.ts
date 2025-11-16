import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.button.padding,
    margin: spacing.xxxl,
    borderRadius: spacing.borderRadius.large,
  },
  text: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
    color: colors.white,
  },
});

