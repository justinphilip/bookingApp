import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: spacing.massive,
  },
  avatar: {
    width: spacing.control.square * 2,
    height: spacing.control.square * 2,
    borderRadius: spacing.borderRadius.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  name: {
    fontSize: fonts.size.hero,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
  },
  role: {
    fontSize: fonts.size.large,
    color: colors.text.secondary,
    marginTop: spacing.sm,
  },
  meta: {
    fontSize: fonts.size.medium,
    color: colors.text.placeholder,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

