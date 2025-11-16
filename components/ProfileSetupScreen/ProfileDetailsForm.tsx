import React from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/profileDetailsForm';

type Props = {
  name: string;
  email: string;
  phone: string;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangePhone: (value: string) => void;
};

const ProfileDetailsForm: React.FC<Props> = ({
  name,
  email,
  phone,
  onChangeName,
  onChangeEmail,
  onChangePhone,
}) => (
  <View style={styles.container}>
    <View style={styles.inputGroup}>
      <Ionicons name="person-outline" size={spacing.icon.medium} color={colors.text.tertiary} />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={onChangeName}
        autoCapitalize="words"
      />
    </View>

    <View style={styles.inputGroup}>
      <Ionicons name="mail-outline" size={spacing.icon.medium} color={colors.text.tertiary} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={onChangeEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
    </View>

    <View style={styles.inputGroup}>
      <Ionicons name="call-outline" size={spacing.icon.medium} color={colors.text.tertiary} />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={onChangePhone}
        keyboardType="phone-pad"
        autoComplete="tel"
      />
    </View>
  </View>
);

export default ProfileDetailsForm;

