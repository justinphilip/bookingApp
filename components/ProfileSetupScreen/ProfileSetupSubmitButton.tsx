import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import styles from './styles/profileSetupSubmitButton';

type Props = {
  onPress: () => void;
};

const ProfileSetupSubmitButton: React.FC<Props> = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>Complete Setup</Text>
  </TouchableOpacity>
);

export default ProfileSetupSubmitButton;

