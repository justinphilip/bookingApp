import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  form: {
    gap: spacing.xxl,
    marginBottom: spacing.massive,
  },
  inputContainer: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.md,
  },
  inputIcon: {
    marginBottom: spacing.sm,
  },
  input: {
    fontSize: fonts.size.large,
    color: colors.text.primary,
  },
  eyeIcon: {
    position: 'absolute',
    right: spacing.xxxl,
    top: spacing.xxxl,
  },
  loginButton: {
    backgroundColor: colors.primary,
    borderRadius: spacing.borderRadius.large,
    paddingVertical: spacing.button.paddingLarge,
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
    color: colors.white,
  },
  forgotPassword: {
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: fonts.size.medium,
    color: colors.primary,
  },
});

