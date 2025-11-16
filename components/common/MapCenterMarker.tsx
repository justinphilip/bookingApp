import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { spacing } from '@/constants';
import styles from './styles/mapCenterMarker';

type Props = {
  color: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

const MapCenterMarker: React.FC<Props> = ({ color, icon = 'location' }) => (
  <View style={styles.container}>
    <Ionicons name={icon} size={spacing.icon.huge} color={color} />
  </View>
);

export default MapCenterMarker;

