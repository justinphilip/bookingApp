import CommuteSummaryCard from '@/components/HomeScreen/CommuteSummaryCard';
import TripSection from '@/components/HomeScreen/TripSection';
import { colors } from '@/constants';
import { useHomeScreen } from '@/hooks/screens/useHomeScreen';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import styles from './styles';

const HomeScreen: React.FC = () => {
  const { userName, recentTrips, upcomingTrips, totalKilometers } = useHomeScreen();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Hi, {userName.split(' ')[0]}</Text>
          <Text style={styles.subtitle}>Daily office ↔ home commute dashboard</Text>
        </View>

        <CommuteSummaryCard totalKilometers={totalKilometers} />

        <TripSection title="Upcoming rides" trips={upcomingTrips} variant="upcoming" />

        <TripSection title="Recent rides" trips={recentTrips} variant="recent" />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

