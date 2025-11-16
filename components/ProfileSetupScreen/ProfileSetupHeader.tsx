import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/profileSetupHeader';

const ProfileSetupHeader: React.FC = () => (
  <View style={styles.container}>
    <Ionicons name="person-circle-outline" size={spacing.icon.colossal} color={colors.primary} />
    <Text style={styles.title}>Complete Your Profile</Text>
    <Text style={styles.subtitle}>Set up your account information</Text>
  </View>
);

export default ProfileSetupHeader;

