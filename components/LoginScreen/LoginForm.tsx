import React from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/constants';
import styles from './styles/loginForm';

type Props = {
  email: string;
  password: string;
  showPassword: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onToggleShowPassword: () => void;
  onSubmit: () => void;
};

const LoginForm: React.FC<Props> = ({
  email,
  password,
  showPassword,
  onEmailChange,
  onPasswordChange,
  onToggleShowPassword,
  onSubmit,
}) => (
  <View style={styles.form}>
    <View style={styles.inputContainer}>
      <Ionicons
        name="mail-outline"
        size={spacing.icon.medium}
        color={colors.text.tertiary}
        style={styles.inputIcon}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={onEmailChange}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
    </View>

    <View style={styles.inputContainer}>
      <Ionicons
        name="lock-closed-outline"
        size={spacing.icon.medium}
        color={colors.text.tertiary}
        style={styles.inputIcon}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry={!showPassword}
        autoCapitalize="none"
        autoComplete="password"
      />
      <TouchableOpacity onPress={onToggleShowPassword} style={styles.eyeIcon}>
        <Ionicons
          name={showPassword ? 'eye-outline' : 'eye-off-outline'}
          size={spacing.icon.medium}
          color={colors.text.tertiary}
        />
      </TouchableOpacity>
    </View>

    <TouchableOpacity style={styles.loginButton} onPress={onSubmit}>
      <Text style={styles.loginButtonText}>Sign In</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.forgotPassword}>
      <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
    </TouchableOpacity>
  </View>
);

export default LoginForm;

