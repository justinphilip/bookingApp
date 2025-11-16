import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    padding: spacing.huge,
    justifyContent: 'center',
  },
});

