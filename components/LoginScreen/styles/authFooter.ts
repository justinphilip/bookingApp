import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xxxl,
  },
  footerText: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
  },
  signUpText: {
    fontSize: fonts.size.medium,
    color: colors.primary,
    fontWeight: fonts.weight.semibold,
  },
});

