import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { spacing } from '@/constants';
import styles from './styles/logoutButton';

type Props = {
  onPress: () => void;
};

const LogoutButton: React.FC<Props> = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Ionicons name="log-out-outline" size={spacing.icon.medium} color="#FFFFFF" />
    <Text style={styles.text}>Logout</Text>
  </TouchableOpacity>
);

export default LogoutButton;

