import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/addressSelector';

type Coordinates = { latitude: number; longitude: number } | null;

type Props = {
  address: string;
  coordinates: Coordinates;
  onSelectPress: () => void;
};

const AddressSelector: React.FC<Props> = ({ address, coordinates, onSelectPress }) => (
  <View style={styles.container}>
    <View style={styles.display}>
      <Ionicons
        name="home-outline"
        size={spacing.icon.medium}
        color={colors.text.tertiary}
        style={styles.icon}
      />
      <Text style={address ? styles.addressText : styles.placeholder}>
        {address || 'Home Address'}
      </Text>
    </View>

    <TouchableOpacity style={styles.mapButton} onPress={onSelectPress}>
      <Ionicons name="map-outline" size={spacing.icon.medium} color={colors.white} />
      <Text style={styles.mapButtonText}>Select on Map</Text>
    </TouchableOpacity>

    {coordinates && (
      <View style={styles.coordinates}>
        <Ionicons name="checkmark-circle" size={spacing.icon.medium} color={colors.success} />
        <Text style={styles.coordinatesText}>
          Lat: {coordinates.latitude.toFixed(6)}, Lng: {coordinates.longitude.toFixed(6)}
        </Text>
      </View>
    )}
  </View>
);

export default AddressSelector;

