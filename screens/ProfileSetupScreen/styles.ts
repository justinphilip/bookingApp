import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.huge,
    paddingTop: spacing.header.top,
  },
  form: {
    width: '100%',
  },
});

