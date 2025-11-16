import React from 'react';
import { Text, View } from 'react-native';
import styles from './styles/profileStatsRow';

type Stat = {
  id: string;
  label: string;
  value: number;
};

type Props = {
  stats: Stat[];
};

const ProfileStatsRow: React.FC<Props> = ({ stats }) => (
  <View style={styles.row}>
    {stats.map(stat => (
      <View key={stat.id} style={styles.card}>
        <Text style={styles.value}>{stat.value}</Text>
        <Text style={styles.label}>{stat.label}</Text>
      </View>
    ))}
  </View>
);

export default ProfileStatsRow;

