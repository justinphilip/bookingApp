import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { spacing } from '@/constants';
import styles from './styles/locationAddressCard';

type Props = {
  label: string;
  address: string;
  color: string;
};

const LocationAddressCard: React.FC<Props> = ({ label, address, color }) => (
  <View style={styles.card}>
    <Ionicons name="location" size={spacing.icon.large} color={color} />
    <View style={styles.info}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.address} numberOfLines={2}>
        {address}
      </Text>
    </View>
  </View>
);

export default LocationAddressCard;

