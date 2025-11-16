import LogoutButton from '@/components/ProfileScreen/LogoutButton';
import ProfileDescriptionCard from '@/components/ProfileScreen/ProfileDescriptionCard';
import ProfileHeader from '@/components/ProfileScreen/ProfileHeader';
import ProfileStatsRow from '@/components/ProfileScreen/ProfileStatsRow';
import RidePreferences from '@/components/ProfileScreen/RidePreferences';
import { useProfileScreen } from '@/hooks/screens/useProfileScreen';
import React from 'react';
import { ScrollView, View } from 'react-native';
import styles from './styles';

const ProfileScreen: React.FC = () => {
  const { user, stats, preferences, handleLogout } = useProfileScreen();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ProfileHeader
          name={user.name}
          role={user.role}
          email={user.email}
          memberSince={user.memberSince}
        />

        <ProfileDescriptionCard description={user.description} />

        <ProfileStatsRow stats={stats} />

        <RidePreferences preferences={preferences} />
      </ScrollView>

      <LogoutButton onPress={handleLogout} />
    </View>
  );
};

export default ProfileScreen;

