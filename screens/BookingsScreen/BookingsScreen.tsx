import {
  DayCard,
  InstructionsCard,
  ScheduleBottomSheet,
  ScheduleSummary,
} from '@/components/BookingsScreen';
import { useBookings } from '@/hooks/use-bookings';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import styles from './styles';

const BookingsScreen: React.FC = () => {
  const {
    bottomSheetRef,
    days,
    selectedDay,
    showTimePicker,
    tempSchedule,
    setShowTimePicker,
    handleDayPress,
    handlePickLocation,
    handleTimeChange,
    handleSaveSchedule,
    handleRemoveSchedule,
    handleCloseBottomSheet,
    handleSubmitWeekSchedule,
    updateTempSchedule,
    formatTime,
  } = useBookings();

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Weekly Cab Schedule</Text>
        <Text style={styles.headerSubtitle}>Set your pickup & drop for the week</Text>
      </View>

      <ScrollView style={styles.calendarContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.weekView}>
          {days?.map((day, index) => (
            <DayCard key={index} day={day} index={index} onPress={handleDayPress} />
          ))}
        </View>

        <ScheduleSummary
          days={days}
          onEditDay={handleDayPress}
          onSubmit={handleSubmitWeekSchedule}
          formatTime={formatTime}
        />

        <InstructionsCard />
      </ScrollView>

      <ScheduleBottomSheet
        bottomSheetRef={bottomSheetRef}
        selectedDay={selectedDay}
        days={days}
        tempSchedule={tempSchedule}
        showTimePicker={showTimePicker}
        onClose={handleCloseBottomSheet}
        onPickLocation={handlePickLocation}
        onTimePickerOpen={setShowTimePicker}
        onTimeChange={handleTimeChange}
        onSave={handleSaveSchedule}
        onRemove={handleRemoveSchedule}
        updateSchedule={updateTempSchedule}
        formatTime={formatTime}
      />
    </GestureHandlerRootView>
  );
};

export default BookingsScreen;

