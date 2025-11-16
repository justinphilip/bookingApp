import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  button: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.borderRadius.large,
    paddingVertical: spacing.button.paddingLarge,
    alignItems: 'center',
    marginTop: spacing.massive,
    shadowColor: colors.shadow.blue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  text: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
    color: colors.white,
  },
});

