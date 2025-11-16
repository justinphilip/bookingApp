import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles/profileHeader';
import { spacing } from '@/constants';

type Props = {
  name: string;
  role: string;
  email: string;
  memberSince: string;
};

const ProfileHeader: React.FC<Props> = ({ name, role, email, memberSince }) => (
  <View style={styles.header}>
    <View style={styles.avatar}>
      <Ionicons name="person" size={spacing.icon.hero} color="#FFFFFF" />
    </View>
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.role}>{role}</Text>
    <Text style={styles.meta}>
      {email} • Member since {memberSince}
    </Text>
  </View>
);

export default ProfileHeader;

