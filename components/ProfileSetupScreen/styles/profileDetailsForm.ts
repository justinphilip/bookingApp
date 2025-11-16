import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    gap: spacing.massive,
    marginBottom: spacing.massive,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxl,
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: fonts.size.large,
    color: colors.text.primary,
  },
});

