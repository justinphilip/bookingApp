import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles/authFooter';

const AuthFooter: React.FC = () => (
  <View style={styles.footer}>
    <Text style={styles.footerText}>{"Don't have an account? "}</Text>
    <TouchableOpacity>
      <Text style={styles.signUpText}>Sign Up</Text>
    </TouchableOpacity>
  </View>
);

export default AuthFooter;

