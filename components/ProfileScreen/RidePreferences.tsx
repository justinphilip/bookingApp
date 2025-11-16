import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/ridePreferences';

type Preference = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
};

type Props = {
  preferences: Preference[];
};

const RidePreferences: React.FC<Props> = ({ preferences }) => (
  <View style={styles.container}>
    <Text style={styles.title}>Ride preferences</Text>
    {preferences.map(pref => (
      <View key={pref.id} style={styles.item}>
        <Ionicons name={pref.icon} size={spacing.icon.medium} color={colors.primary} />
        <Text style={styles.text}>{pref.text}</Text>
      </View>
    ))}
  </View>
);

export default RidePreferences;

