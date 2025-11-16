import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    paddingTop: spacing.header.top,
    paddingHorizontal: spacing.xxxl,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.colossal,
  },
  header: {
    marginBottom: spacing.massive,
    alignItems: 'center',
  },
  title: {
    fontSize: fonts.size.hero,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginTop: spacing.xxl,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fonts.size.large,
    color: colors.text.tertiary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
});

