import React from 'react';
import { Text, View } from 'react-native';
import styles from './styles/profileDescriptionCard';

type Props = {
  description: string;
};

const ProfileDescriptionCard: React.FC<Props> = ({ description }) => (
  <View style={styles.card}>
    <Text style={styles.text}>{description}</Text>
  </View>
);

export default ProfileDescriptionCard;

