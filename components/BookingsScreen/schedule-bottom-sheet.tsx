import React, { useMemo, useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import BottomSheet, { BottomSheetScrollView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { RideSchedule, DayData } from '@/hooks/use-bookings';
import { LocationTypeSelector } from './location-type-selector';
import { colors, spacing, fonts } from '@/constants';

type ScheduleBottomSheetProps = {
  bottomSheetRef: React.RefObject<BottomSheet | null>;
  selectedDay: number | null;
  days: DayData[];
  tempSchedule: RideSchedule;
  showTimePicker: 'pickup' | 'drop' | null;
  onClose: () => void;
  onPickLocation: (type: 'pickup' | 'drop') => void;
  onTimePickerOpen: (type: 'pickup' | 'drop') => void;
  onTimeChange: (event: any, selectedTime?: Date) => void;
  onSave: () => void;
  onRemove: () => void;
  updateSchedule: (updates: Partial<RideSchedule>) => void;
  formatTime: (date: Date) => string;
};

export const ScheduleBottomSheet: React.FC<ScheduleBottomSheetProps> = ({
  bottomSheetRef,
  selectedDay,
  days,
  tempSchedule,
  showTimePicker,
  onClose,
  onPickLocation,
  onTimePickerOpen,
  onTimeChange,
  onSave,
  onRemove,
  updateSchedule,
  formatTime,
}) => {
  const currentDay = selectedDay !== null ? days[selectedDay] : null;
  const snapPoints = useMemo(() => ['85%'], []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <>
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        onClose={onClose}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {currentDay ? `Schedule for ${currentDay.dayName}` : 'Select a working day'}
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        {currentDay ? (
        <BottomSheetScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Pickup Location Type</Text>
            <LocationTypeSelector
              selectedType={tempSchedule.pickupLocationType}
              onSelect={(type) => updateSchedule({ pickupLocationType: type })}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Pickup Location</Text>
            <TouchableOpacity 
              style={styles.locationInputContainer}
              onPress={() => onPickLocation('pickup')}
            >
              <Ionicons name="location" size={spacing.icon.medium} color={colors.location.pickup} style={styles.inputIcon} />
              <Text style={[
                styles.locationText,
                !tempSchedule.pickupLocation && styles.locationPlaceholderText
              ]}>
                {tempSchedule.pickupLocation || 'Select pickup location on map'}
              </Text>
              <Ionicons name="chevron-forward" size={spacing.icon.medium} color={colors.text.disabled} />
            </TouchableOpacity>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Pickup Time</Text>
            <TouchableOpacity 
              style={styles.timeInput}
              onPress={() => onTimePickerOpen('pickup')}
            >
              <Ionicons name="time" size={spacing.icon.medium} color={colors.primary} />
              <Text style={styles.timeText}>{formatTime(tempSchedule.pickupTime)}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Drop Location Type</Text>
            <LocationTypeSelector
              selectedType={tempSchedule.dropLocationType}
              onSelect={(type) => updateSchedule({ dropLocationType: type })}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Drop Location</Text>
            <TouchableOpacity 
              style={styles.locationInputContainer}
              onPress={() => onPickLocation('drop')}
            >
              <Ionicons name="location" size={spacing.icon.medium} color={colors.location.drop} style={styles.inputIcon} />
              <Text style={[
                styles.locationText,
                !tempSchedule.dropLocation && styles.locationPlaceholderText
              ]}>
                {tempSchedule.dropLocation || 'Select drop location on map'}
              </Text>
              <Ionicons name="chevron-forward" size={spacing.icon.medium} color={colors.text.disabled} />
            </TouchableOpacity>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Drop Time</Text>
            <TouchableOpacity 
              style={styles.timeInput}
              onPress={() => onTimePickerOpen('drop')}
            >
              <Ionicons name="time" size={spacing.icon.medium} color={colors.primary} />
              <Text style={styles.timeText}>{formatTime(tempSchedule.dropTime)}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            {currentDay?.schedule && (
              <TouchableOpacity 
                style={styles.removeButton}
                onPress={onRemove}
              >
                <Ionicons name="trash" size={spacing.icon.medium} color={colors.danger} />
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={[styles.saveButton, currentDay?.schedule && { flex: 1 }]}
              onPress={onSave}
            >
              <Ionicons name="checkmark" size={spacing.icon.medium} color={colors.white} />
              <Text style={styles.saveButtonText}>Save Schedule</Text>
            </TouchableOpacity>
          </View>
        </BottomSheetScrollView>
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>Tap a working day on the calendar to set its schedule.</Text>
          </View>
        )}
      </BottomSheet>

      {showTimePicker && (
        <DateTimePicker
          value={showTimePicker === 'pickup' ? tempSchedule.pickupTime : tempSchedule.dropTime}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={onTimeChange}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: colors.background.primary,
  },
  handleIndicator: {
    backgroundColor: colors.border.light,
    width: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.modal.padding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border.light,
  },
  title: {
    fontSize: fonts.size.huge,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
  },
  closeButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.modal.padding,
    paddingBottom: spacing.massive,
  },
  formGroup: {
    marginBottom: spacing.xxxl,
  },
  label: {
    fontSize: fonts.size.medium,
    fontWeight: fonts.weight.semibold,
    color: colors.text.placeholder,
    marginBottom: spacing.md,
  },
  locationInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.xxl,
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border.light,
    gap: spacing.lg,
  },
  inputIcon: {
    marginRight: 0,
  },
  locationText: {
    flex: 1,
    fontSize: fonts.size.large,
    color: colors.text.primary,
  },
  locationPlaceholderText: {
    color: colors.text.disabled,
  },
  divider: {
    height: spacing.borderWidth.thin,
    backgroundColor: colors.border.light,
    marginVertical: spacing.xxxl,
  },
  timeInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.xxl,
    gap: spacing.lg,
    borderWidth: spacing.borderWidth.thin,
    borderColor: colors.border.light,
  },
  timeText: {
    fontSize: fonts.size.large,
    color: colors.text.primary,
    fontWeight: fonts.weight.medium,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.xxxl,
  },
  saveButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.button.paddingLarge,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
  },
  removeButton: {
    backgroundColor: colors.badge.dangerBackground,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.button.paddingLarge,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    minWidth: 120,
  },
  removeButtonText: {
    color: colors.badge.dangerText,
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.semibold,
  },
  placeholderContainer: {
    padding: spacing.xxxl,
  },
  placeholderText: {
    textAlign: 'center',
    color: colors.text.placeholder,
    fontSize: fonts.size.medium,
  },
});

