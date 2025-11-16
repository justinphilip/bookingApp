import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import { Trip } from './TripSection';
import styles from './styles/tripRow';

type Props = {
  trip: Trip;
  variant: 'upcoming' | 'recent';
};

const TripRow: React.FC<Props> = ({ trip, variant }) => {
  return (
    <View style={styles.row}>
      <View style={[styles.iconWrapper, variant === 'recent' && styles.recentIcon]}>
        <Ionicons
          name={variant === 'upcoming' ? 'calendar-outline' : 'time-outline'}
          size={spacing.icon.medium}
          color={colors.white}
        />
      </View>
      <View style={styles.details}>
        <Text style={styles.route}>{trip.route}</Text>
        <Text style={styles.meta}>{trip.date}</Text>
      </View>
      <Text style={styles.kms}>{trip.kms} km</Text>
    </View>
  );
};

export default TripRow;

