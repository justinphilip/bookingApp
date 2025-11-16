import { colors, fonts, spacing } from '@/constants';
import { DayData } from '@/hooks/use-bookings';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ScheduleSummaryProps = {
  days: DayData[];
  onEditDay: (dayIndex: number) => void;
  onSubmit: () => void;
  formatTime: (date: Date) => string;
};

export const ScheduleSummary: React.FC<ScheduleSummaryProps> = ({
  days,
  onEditDay,
  onSubmit,
  formatTime,
}) => {
  const scheduledDays = days.filter(day => day.schedule);

  if (scheduledDays.length === 0) {
    return null;
  }

  return (
    <View style={styles.scheduleSummary}>
      <Text style={styles.summaryTitle}>Your Schedule</Text>
      {scheduledDays.map((day, index) => {
        const dayIndex = days.indexOf(day);
        return (
          <View key={index} style={styles.summaryItem}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryDay}>
                {day.dayName}, {day.month} {day.dayNumber}
              </Text>
              <TouchableOpacity onPress={() => onEditDay(dayIndex)}>
                <Ionicons name="pencil" size={18} color="#007AFF" />
              </TouchableOpacity>
            </View>
            <View style={styles.summaryDetails}>
              <View style={styles.summaryRow}>
                <Ionicons name="location" size={16} color="#34C759" />
                <View style={styles.summaryTextContainer}>
                  <Text style={styles.summaryText} numberOfLines={1}>
                    {day.schedule?.pickupLocation}
                  </Text>
                  <View style={styles.summaryMeta}>
                    <View style={styles.locationTypeBadge}>
                      <Text style={styles.locationTypeBadgeText}>{day.schedule?.pickupLocationType}</Text>
                    </View>
                    <Text style={styles.summaryTime}>
                      {formatTime(day.schedule!.pickupTime)}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.summaryRow}>
                <Ionicons name="location" size={16} color="#FF3B30" />
                <View style={styles.summaryTextContainer}>
                  <Text style={styles.summaryText} numberOfLines={1}>
                    {day.schedule?.dropLocation}
                  </Text>
                  <View style={styles.summaryMeta}>
                    <View style={styles.locationTypeBadge}>
                      <Text style={styles.locationTypeBadgeText}>{day.schedule?.dropLocationType}</Text>
                    </View>
                    <Text style={styles.summaryTime}>
                      {formatTime(day.schedule!.dropTime)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        );
      })}
      
      <TouchableOpacity 
        style={styles.submitButton}
        onPress={onSubmit}
      >
        <Ionicons name="send" size={20} color="#FFFFFF" />
        <Text style={styles.submitButtonText}>Submit Weekly Schedule</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  scheduleSummary: {
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.modal.padding,
    marginTop: spacing.lg,
    marginBottom: spacing.xxxl,
    shadowColor: colors.shadow.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: fonts.size.xxlarge,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginBottom: spacing.xl,
  },
  summaryItem: {
    marginBottom: spacing.xl,
    paddingBottom: spacing.xl,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border.light,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryDay: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
    color: colors.text.primary,
  },
  summaryDetails: {
    gap: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  summaryTextContainer: {
    flex: 1,
  },
  summaryText: {
    fontSize: fonts.size.medium,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  summaryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  summaryTime: {
    fontSize: fonts.size.regular,
    color: colors.text.placeholder,
    fontWeight: fonts.weight.medium,
  },
  locationTypeBadge: {
    backgroundColor: colors.badge.background,
    paddingHorizontal: spacing.badge.paddingHorizontal,
    paddingVertical: spacing.badge.paddingVertical,
    borderRadius: spacing.borderRadius.small,
  },
  locationTypeBadgeText: {
    fontSize: fonts.size.small,
    color: colors.badge.text,
    fontWeight: fonts.weight.semibold,
  },
  submitButton: {
    backgroundColor: colors.success,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.button.paddingLarge,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
  },
});

