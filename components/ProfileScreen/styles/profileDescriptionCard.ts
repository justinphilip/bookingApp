import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  card: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.massive,
    marginBottom: spacing.massive,
  },
  text: {
    fontSize: fonts.size.large,
    color: colors.text.secondary,
    lineHeight: fonts.lineHeight.relaxed,
  },
});

