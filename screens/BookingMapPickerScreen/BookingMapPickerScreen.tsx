import LocationAddressCard from '@/components/BookingMapPickerScreen/LocationAddressCard';
import MapCenterMarker from '@/components/common/MapCenterMarker';
import MapConfirmButton from '@/components/common/MapConfirmButton';
import MapScreenHeader from '@/components/common/MapScreenHeader';
import { colors } from '@/constants';
import { useBookingMapPickerScreen } from '@/hooks/screens/useBookingMapPickerScreen';
import React from 'react';
import { View } from 'react-native';
import MapView from 'react-native-maps';
import styles from './styles';

const BookingMapPickerScreen: React.FC = () => {
  const {
    mapRef,
    region,
    address,
    loading,
    locationType,
    handleRegionChangeComplete,
    handleConfirm,
    handleBack,
  } = useBookingMapPickerScreen();

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={handleRegionChangeComplete}
      />

      <MapCenterMarker
        color={locationType === 'Pickup' ? colors.location.pickup : colors.location.drop}
      />

      <MapScreenHeader
        title={`Select ${locationType} Location`}
        subtitle={address}
        onBack={handleBack}
      />

      <View style={styles.footer}>
        <LocationAddressCard
          label={`${locationType} Address`}
          address={address || 'Move map to select location'}
          color={locationType === 'Pickup' ? colors.location.pickup : colors.location.drop}
        />

        <MapConfirmButton
          label={`Confirm ${locationType}`}
          onPress={handleConfirm}
          loading={loading}
          backgroundColor={
            locationType === 'Pickup' ? colors.location.pickup : colors.location.drop
          }
        />
      </View>
    </View>
  );
};

export default BookingMapPickerScreen;

