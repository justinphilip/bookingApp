import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/mapConfirmButton';

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  backgroundColor?: string;
};

const MapConfirmButton: React.FC<Props> = ({
  label,
  onPress,
  loading,
  icon = 'checkmark',
  backgroundColor,
}) => (
  <TouchableOpacity
    style={[styles.button, backgroundColor ? { backgroundColor } : null]}
    onPress={onPress}
    disabled={loading}>
    {loading ? (
      <ActivityIndicator color={colors.white} />
    ) : (
      <>
        <Ionicons name={icon} size={spacing.icon.large} color={colors.white} />
        <Text style={styles.text}>{label}</Text>
      </>
    )}
  </TouchableOpacity>
);

export default MapConfirmButton;

