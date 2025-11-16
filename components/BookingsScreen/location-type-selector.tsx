import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LocationType } from '@/hooks/use-bookings';
import { colors, spacing, fonts } from '@/constants';

type LocationTypeSelectorProps = {
  selectedType: LocationType;
  onSelect: (type: LocationType) => void;
};

export const LocationTypeSelector: React.FC<LocationTypeSelectorProps> = ({
  selectedType,
  onSelect,
}) => {
  return (
    <View style={styles.locationTypeContainer}>
      <TouchableOpacity
        style={[
          styles.locationTypeButton,
          selectedType === 'Home' && styles.locationTypeButtonActive,
        ]}
        onPress={() => onSelect('Home')}
      >
        <Ionicons 
          name="home" 
          size={20} 
          color={selectedType === 'Home' ? '#FFFFFF' : '#007AFF'} 
        />
        <Text style={[
          styles.locationTypeText,
          selectedType === 'Home' && styles.locationTypeTextActive,
        ]}>
          Home
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.locationTypeButton,
          selectedType === 'Office' && styles.locationTypeButtonActive,
        ]}
        onPress={() => onSelect('Office')}
      >
        <Ionicons 
          name="briefcase" 
          size={20} 
          color={selectedType === 'Office' ? '#FFFFFF' : '#007AFF'} 
        />
        <Text style={[
          styles.locationTypeText,
          selectedType === 'Office' && styles.locationTypeTextActive,
        ]}>
          Office
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  locationTypeContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  locationTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.button.padding,
    gap: spacing.md,
    borderWidth: spacing.borderWidth.medium,
    borderColor: colors.border.primary,
  },
  locationTypeButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  locationTypeText: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
    color: colors.primary,
  },
  locationTypeTextActive: {
    color: colors.white,
  },
});

