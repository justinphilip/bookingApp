import { useState, useRef } from 'react';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';

export const useMapPickerScreen = () => {
  const router = useRouter();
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

  const handleRegionChangeComplete = (newRegion: any) => {
    setCenterCoordinate({
      latitude: newRegion.latitude,
      longitude: newRegion.longitude,
    });
    setRegion(newRegion);
  };

  const handleConfirm = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      let address = '';

      if (status !== 'granted') {
        address = `${centerCoordinate.latitude.toFixed(6)}, ${centerCoordinate.longitude.toFixed(6)}`;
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
            result.country,
          ].filter(Boolean);

          address = addressParts.join(', ');
        } else {
          address = `${centerCoordinate.latitude.toFixed(6)}, ${centerCoordinate.longitude.toFixed(6)}`;
        }
      }

      router.navigate({
        pathname: '/profile-setup',
        params: {
          address,
          latitude: centerCoordinate.latitude.toString(),
          longitude: centerCoordinate.longitude.toString(),
        },
      });
    } catch (error) {
      router.navigate({
        pathname: '/profile-setup',
        params: {
          address: `${centerCoordinate.latitude.toFixed(6)}, ${centerCoordinate.longitude.toFixed(6)}`,
          latitude: centerCoordinate.latitude.toString(),
          longitude: centerCoordinate.longitude.toString(),
        },
      });
    }
  };

  const handleBack = () => {
    router.back();
  };

  return {
    mapRef,
    region,
    handleRegionChangeComplete,
    handleConfirm,
    handleBack,
  };
};

