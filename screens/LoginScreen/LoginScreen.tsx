import AuthFooter from '@/components/LoginScreen/AuthFooter';
import LoginForm from '@/components/LoginScreen/LoginForm';
import LoginHeader from '@/components/LoginScreen/LoginHeader';
import { useLoginScreen } from '@/hooks/screens/useLoginScreen';
import React from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import styles from './styles';

const LoginScreen: React.FC = () => {
  const {
    email,
    password,
    showPassword,
    setEmail,
    setPassword,
    togglePasswordVisibility,
    handleLogin,
  } = useLoginScreen();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.content}>
        <LoginHeader />

        <LoginForm
          email={email}
          password={password}
          showPassword={showPassword}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onToggleShowPassword={togglePasswordVisibility}
          onSubmit={handleLogin}
        />

        <AuthFooter />
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

