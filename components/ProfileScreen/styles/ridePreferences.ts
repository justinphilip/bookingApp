import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    marginBottom: spacing.massive,
  },
  title: {
    fontSize: fonts.size.xxlarge,
    fontWeight: fonts.weight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border.light,
  },
  text: {
    flex: 1,
    fontSize: fonts.size.large,
    color: colors.text.secondary,
    lineHeight: fonts.lineHeight.relaxed,
  },
});

