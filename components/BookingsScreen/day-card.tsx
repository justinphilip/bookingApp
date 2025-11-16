import { colors, fonts, spacing } from '@/constants';
import { DayData } from '@/hooks/use-bookings';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DayCardProps = {
  day: DayData;
  index: number;
  onPress: (index: number) => void;
};

export const DayCard: React.FC<DayCardProps> = ({ day, index, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.dayCard,
        !day.isWorkingDay && styles.dayCardDisabled,
        day.schedule && styles.dayCardScheduled,
      ]}
      onPress={() => onPress(index)}
      disabled={!day.isWorkingDay}
    >
      <Text style={[
        styles.dayName,
        !day.isWorkingDay && styles.textDisabled,
        day.schedule && styles.textScheduled,
      ]}>
        {day.dayName}
      </Text>
      <Text style={[
        styles.dayNumber,
        !day.isWorkingDay && styles.textDisabled,
        day.schedule && styles.textScheduled,
      ]}>
        {day.dayNumber}
      </Text>
      <Text style={[
        styles.monthText,
        !day.isWorkingDay && styles.textDisabled,
        day.schedule && styles.textScheduled,
      ]}>
        {day.month}
      </Text>
      {!day.isWorkingDay && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>OFF</Text>
        </View>
      )}
      {day.schedule && (
        <View style={styles.scheduledBadge}>
          <Ionicons name="checkmark-circle" size={20} color="#34C759" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  dayCard: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.card.padding,
    marginBottom: spacing.card.margin,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: spacing.borderWidth.medium,
    borderColor: colors.border.primary,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayCardDisabled: {
    backgroundColor: colors.schedule.disabled,
    borderColor: colors.border.light,
    opacity: 0.6,
  },
  dayCardScheduled: {
    backgroundColor: colors.schedule.scheduled,
    borderColor: colors.border.success,
  },
  dayName: {
    fontSize: fonts.size.medium,
    fontWeight: fonts.weight.semibold,
    color: colors.schedule.working,
    marginBottom: spacing.sm,
  },
  dayNumber: {
    fontSize: fonts.size.massive,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  monthText: {
    fontSize: fonts.size.regular,
    color: colors.text.placeholder,
  },
  textDisabled: {
    color: colors.text.disabled,
  },
  textScheduled: {
    color: colors.success,
  },
  badge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: colors.danger,
    borderRadius: spacing.borderRadius.medium,
    paddingHorizontal: spacing.badge.padding,
    paddingVertical: spacing.badge.paddingVertical,
  },
  badgeText: {
    color: colors.white,
    fontSize: fonts.size.tiny,
    fontWeight: fonts.weight.bold,
  },
  scheduledBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
});

