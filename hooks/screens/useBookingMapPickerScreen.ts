import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import MapView from 'react-native-maps';

export const useBookingMapPickerScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const mapRef = useRef<MapView>(null);

  const [centerCoordinate, setCenterCoordinate] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [region, setRegion] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState('');

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        const newRegion = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        };
        setRegion(newRegion);
        setCenterCoordinate({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    } catch (error) {
      console.log('Error getting location:', error);
    }
  };

  const handleRegionChangeComplete = async (newRegion: any) => {
    setCenterCoordinate({
      latitude: newRegion.latitude,
      longitude: newRegion.longitude,
    });
    setRegion(newRegion);

    try {
      const results = await Location.reverseGeocodeAsync({
        latitude: newRegion.latitude,
        longitude: newRegion.longitude,
      });

      if (results && results.length > 0) {
        const result = results[0];
        const addressParts = [result.streetNumber, result.street, result.city, result.region].filter(
          Boolean,
        );

        setAddress(addressParts.join(', ') || 'Selected Location');
      }
    } catch (error) {
      setAddress('Selected Location');
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      let finalAddress = '';

      if (status !== 'granted') {
        finalAddress = `${centerCoordinate.latitude.toFixed(6)}, ${centerCoordinate.longitude.toFixed(6)}`;
      } else {
        const results = await Location.reverseGeocodeAsync({
          latitude: centerCoordinate.latitude,
          longitude: centerCoordinate.longitude,
        });

        if (results && results.length > 0) {
          const result = results[0];
          const addressParts = [
            result.streetNumber,
            result.street,
            result.city,
            result.region,
            result.postalCode,
          ].filter(Boolean);

          finalAddress = addressParts.join(', ');
        } else {
          finalAddress = `${centerCoordinate.latitude.toFixed(6)}, ${centerCoordinate.longitude.toFixed(6)}`;
        }
      }

      await AsyncStorage.setItem(
        'selectedLocation',
        JSON.stringify({
          address: finalAddress,
          latitude: centerCoordinate.latitude,
          longitude: centerCoordinate.longitude,
          type: params.type,
        }),
      );

      router.back();
    } catch (error) {
      console.log('Error confirming location:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const locationType = params.type === 'pickup' ? 'Pickup' : 'Drop';

  return {
    mapRef,
    region,
    address,
    loading,
    locationType,
    handleRegionChangeComplete,
    handleConfirm,
    handleBack,
  };
};

