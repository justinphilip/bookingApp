import React from 'react';
import { Text, View } from 'react-native';
import TripList from './TripList';
import styles from './styles/tripSection';

export type Trip = {
  id: string;
  route: string;
  date: string;
  kms: number;
};

type Props = {
  title: string;
  trips: Trip[];
  variant?: 'upcoming' | 'recent';
};

const TripSection: React.FC<Props> = ({ title, trips, variant = 'upcoming' }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      <TripList trips={trips} variant={variant} />
    </View>
  );
};

export default TripSection;

