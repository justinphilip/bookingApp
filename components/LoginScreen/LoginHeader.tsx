import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/loginHeader';

const LoginHeader: React.FC = () => (
  <View style={styles.container}>
    <Ionicons name="calendar" size={spacing.icon.colossal} color={colors.primary} />
    <Text style={styles.title}>Booking App</Text>
    <Text style={styles.subtitle}>Sign in to continue</Text>
  </View>
);

export default LoginHeader;

