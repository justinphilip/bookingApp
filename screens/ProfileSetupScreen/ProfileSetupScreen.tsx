import AddressSelector from '@/components/ProfileSetupScreen/AddressSelector';
import ProfileDetailsForm from '@/components/ProfileSetupScreen/ProfileDetailsForm';
import ProfileSetupHeader from '@/components/ProfileSetupScreen/ProfileSetupHeader';
import ProfileSetupSubmitButton from '@/components/ProfileSetupScreen/ProfileSetupSubmitButton';
import { useProfileSetupScreen } from '@/hooks/screens/useProfileSetupScreen';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import styles from './styles';

const ProfileSetupScreen: React.FC = () => {
  const {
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
  } = useProfileSetupScreen();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <ProfileSetupHeader />

        <View style={styles.form}>
          <ProfileDetailsForm
            name={name}
            email={email}
            phone={phone}
            onChangeName={setName}
            onChangeEmail={setEmail}
            onChangePhone={setPhone}
          />

          <AddressSelector
            address={address}
            coordinates={coordinates}
            onSelectPress={handleOpenMap}
          />

          <ProfileSetupSubmitButton onPress={handleSubmit} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ProfileSetupScreen;

