import { StyleSheet } from 'react-native';
import { spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -spacing.icon.huge / 2,
    marginLeft: -spacing.icon.huge / 2,
    elevation: 5,
  },
});

