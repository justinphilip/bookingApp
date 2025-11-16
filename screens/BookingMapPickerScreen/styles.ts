import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.xxl,
    paddingBottom: spacing.modal.bottom,
    backgroundColor: colors.background.overlayLight,
  },
});

