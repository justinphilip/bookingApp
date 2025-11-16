import React from 'react';
import { View } from 'react-native';
import TripRow from './TripRow';
import { Trip } from './TripSection';

type Props = {
  trips: Trip[];
  variant: 'upcoming' | 'recent';
};

const TripList: React.FC<Props> = ({ trips, variant }) => {
  return (
    <View>
      {trips.map(trip => (
        <TripRow key={trip.id} trip={trip} variant={variant} />
      ))}
    </View>
  );
};

export default TripList;

