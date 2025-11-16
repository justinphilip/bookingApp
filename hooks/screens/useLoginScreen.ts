import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

export const useLoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    const isFirstLogin = true;

    if (isFirstLogin) {
      router.replace('/profile-setup');
    } else {
      router.replace('/(tabs)/home');
    }
  };

  return {
    email,
    password,
    showPassword,
    setEmail,
    setPassword,
    togglePasswordVisibility,
    handleLogin,
  };
};

