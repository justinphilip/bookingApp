import MapCenterMarker from '@/components/common/MapCenterMarker';
import MapConfirmButton from '@/components/common/MapConfirmButton';
import MapScreenHeader from '@/components/common/MapScreenHeader';
import { colors } from '@/constants';
import { useMapPickerScreen } from '@/hooks/screens/useMapPickerScreen';
import React from 'react';
import { View } from 'react-native';
import MapView from 'react-native-maps';
import styles from './styles';

const MapPickerScreen: React.FC = () => {
  const { mapRef, region, handleRegionChangeComplete, handleConfirm, handleBack } =
    useMapPickerScreen();

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={handleRegionChangeComplete}
      />

      <MapCenterMarker color={colors.danger} />

      <MapScreenHeader title="Select Location" onBack={handleBack} />

      <View style={styles.footer}>
        <MapConfirmButton label="Confirm Location" onPress={handleConfirm} />
      </View>
    </View>
  );
};

export default MapPickerScreen;

