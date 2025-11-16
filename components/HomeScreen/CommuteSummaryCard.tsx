import { colors, spacing } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import styles from './styles/commuteSummaryCard';

type Props = {
  totalKilometers: number;
};

const CommuteSummaryCard: React.FC<Props> = ({ totalKilometers }) => {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.label}>Total commute distance</Text>
        <Text style={styles.value}>{totalKilometers} km</Text>
        <Text style={styles.meta}>Home ↔ Office rides scheduled</Text>
      </View>
      <Ionicons name="swap-vertical" size={spacing.icon.large} color={colors.primary} />
    </View>
  );
};

export default CommuteSummaryCard;

