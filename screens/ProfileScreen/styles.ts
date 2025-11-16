import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: spacing.xxxl,
  },
  scrollContent: {
    paddingTop: spacing.header.top,
    paddingBottom: spacing.colossal,
  },
});

