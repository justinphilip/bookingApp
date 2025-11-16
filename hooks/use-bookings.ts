import BottomSheet from '@gorhom/bottom-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

export type LocationType = 'Home' | 'Office';

export type RideSchedule = {
  pickupLocation: string;
  dropLocation: string;
  pickupTime: Date;
  dropTime: Date;
  pickupLocationType: LocationType;
  dropLocationType: LocationType;
  pickupCoords?: { latitude: number; longitude: number };
  dropCoords?: { latitude: number; longitude: number };
};

export type DayData = {
  date: Date;
  dayName: string;
  dayNumber: number;
  month: string;
  isWorkingDay: boolean;
  schedule?: RideSchedule;
};

export const useBookings = () => {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [days, setDays] = useState<DayData[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showTimePicker, setShowTimePicker] = useState<'pickup' | 'drop' | null>(null);
  const [pendingLocationSelection, setPendingLocationSelection] = useState<'pickup' | 'drop' | null>(null);
  
  const [tempSchedule, setTempSchedule] = useState<RideSchedule>({
    pickupLocation: '',
    dropLocation: '',
    pickupTime: new Date(),
    dropTime: new Date(),
    pickupLocationType: 'Home',
    dropLocationType: 'Office',
  });

  useEffect(() => {
    generateNext7Days();
    requestLocationPermission();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      checkForLocationReturn();
    }, [])
  );

  const requestLocationPermission = async () => {
    await Location.requestForegroundPermissionsAsync();
  };

  const checkForLocationReturn = async () => {
    try {
      const locationData = await AsyncStorage.getItem('selectedLocation');
      if (locationData) {
        const { address, latitude, longitude, type } = JSON.parse(locationData);
        
        if (type === 'pickup') {
          setTempSchedule(prev => ({
            ...prev,
            pickupLocation: address,
            pickupCoords: { latitude, longitude },
          }));
        } else {
          setTempSchedule(prev => ({
            ...prev,
            dropLocation: address,
            dropCoords: { latitude, longitude },
          }));
        }
        
        await AsyncStorage.removeItem('selectedLocation');
        bottomSheetRef.current?.expand();
      }
    } catch (error) {
      console.log('Error checking location return:', error);
    }
  };

  const generateNext7Days = () => {
    const today = new Date();
    const daysArray: DayData[] = [];
    let workingDaysCount = 0;

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const dayOfWeek = date.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isWorkingDay = workingDaysCount < 5 && !isWeekend;
      
      if (isWorkingDay) {
        workingDaysCount++;
      }

      daysArray.push({
        date,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        isWorkingDay,
      });
    }

    setDays(daysArray);
  };

  const handleDayPress = (index: number) => {
    if (!days[index].isWorkingDay) {
      Alert.alert('Not Available', 'This day is not a working day');
      return;
    }
    setSelectedDay(index);
    
    if (days[index].schedule) {
      setTempSchedule(days[index].schedule!);
    } else {
      const defaultPickupTime = new Date(days[index].date);
      defaultPickupTime.setHours(9, 0, 0, 0);
      const defaultDropTime = new Date(days[index].date);
      defaultDropTime.setHours(18, 0, 0, 0);
      
      setTempSchedule({
        pickupLocation: '',
        dropLocation: '',
        pickupTime: defaultPickupTime,
        dropTime: defaultDropTime,
        pickupLocationType: 'Home',
        dropLocationType: 'Office',
      });
    }
  };

  const handlePickLocation = (type: 'pickup' | 'drop') => {
    setPendingLocationSelection(type);
    bottomSheetRef.current?.close();
    router.push({
      pathname: '/booking-map-picker',
      params: {
        type,
        dayIndex: selectedDay?.toString() || '0',
      },
    });
  };

  const handleTimeChange = (event: any, selectedTime?: Date) => {
    if (selectedTime) {
      if (showTimePicker === 'pickup') {
        setTempSchedule({ ...tempSchedule, pickupTime: selectedTime });
      } else if (showTimePicker === 'drop') {
        setTempSchedule({ ...tempSchedule, dropTime: selectedTime });
      }
    }
    setShowTimePicker(null);
  };

  const handleSaveSchedule = () => {
    if (!tempSchedule.pickupLocation || !tempSchedule.dropLocation) {
      Alert.alert('Incomplete', 'Please select both pickup and drop locations');
      return;
    }

    if (selectedDay !== null) {
      const updatedDays = [...days];
      updatedDays[selectedDay].schedule = tempSchedule;
      setDays(updatedDays);
      bottomSheetRef.current?.close();
      Alert.alert('Success', 'Schedule saved for this day');
    }
  };

  const handleRemoveSchedule = () => {
    if (selectedDay !== null) {
      const updatedDays = [...days];
      delete updatedDays[selectedDay].schedule;
      setDays(updatedDays);
      bottomSheetRef.current?.close();
      Alert.alert('Removed', 'Schedule removed for this day');
    }
  };

  useEffect(() => {
    if (selectedDay !== null) {
      bottomSheetRef.current?.expand();
    }
  }, [selectedDay]);

  const handleCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
  };

  const handleSubmitWeekSchedule = () => {
    const scheduledDays = days.filter(day => day.schedule);
    
    if (scheduledDays.length === 0) {
      Alert.alert('No Schedule', 'Please add schedule for at least one day');
      return;
    }

    const scheduleDetails = scheduledDays.map(day => 
      `${day.dayName} ${day.month} ${day.dayNumber}: ${day.schedule?.pickupLocation} → ${day.schedule?.dropLocation}`
    ).join('\n');

    Alert.alert(
      'Submit Schedule', 
      `Submit schedule for ${scheduledDays.length} day(s)?\n\n${scheduleDetails}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Submit', 
          onPress: () => {
            Alert.alert('Success', 'Your weekly cab schedule has been submitted!');
          }
        }
      ]
    );
  };

  const updateTempSchedule = (updates: Partial<RideSchedule>) => {
    setTempSchedule(prev => ({ ...prev, ...updates }));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  return {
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
  };
};
