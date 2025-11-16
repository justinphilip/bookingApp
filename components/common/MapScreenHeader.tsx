import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles/mapScreenHeader';
import { colors, spacing } from '@/constants';

type Props = {
  title: string;
  subtitle?: string;
  onBack: () => void;
};

const MapScreenHeader: React.FC<Props> = ({ title, subtitle, onBack }) => (
  <View style={styles.container}>
    <TouchableOpacity style={styles.backButton} onPress={onBack}>
      <Ionicons name="arrow-back" size={spacing.icon.large} color={colors.text.secondary} />
    </TouchableOpacity>
    <View style={styles.titleWrapper}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? (
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </View>
    <View style={styles.placeholder} />
  </View>
);

export default MapScreenHeader;

