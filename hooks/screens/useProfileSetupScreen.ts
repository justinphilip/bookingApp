import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

type Coordinates = { latitude: number; longitude: number } | null;

export const useProfileSetupScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [coordinates, setCoordinates] = useState<Coordinates>(null);

  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    if (params.address) {
      setAddress(params.address as string);
    }

    if (params.latitude && params.longitude) {
      setCoordinates({
        latitude: parseFloat(params.latitude as string),
        longitude: parseFloat(params.longitude as string),
      });
    }
  }, [params.address, params.latitude, params.longitude]);

  const handleSubmit = () => {
    if (!name || !email || !phone || !address) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!coordinates) {
      Alert.alert('Error', 'Please select your address on the map');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    router.replace('/(tabs)/home');
  };

  const handleOpenMap = () => {
    router.push('/map-picker');
  };

  return {
    name,
    email,
    phone,
    address,
    coordinates,
    setName,
    setEmail,
    setPhone,
    handleOpenMap,
    handleSubmit,
  };
};

