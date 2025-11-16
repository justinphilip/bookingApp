import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, fonts } from '@/constants';

export const InstructionsCard: React.FC = () => {
  return (
    <View style={styles.instructions}>
      <Text style={styles.instructionsTitle}>How to Schedule</Text>
      <Text style={styles.instructionsText}>1. Tap on any working day</Text>
      <Text style={styles.instructionsText}>2. Select pickup & drop locations</Text>
      <Text style={styles.instructionsText}>3. Set your preferred times</Text>
      <Text style={styles.instructionsText}>4. Save and repeat for other days</Text>
      <Text style={styles.instructionsText}>5. Submit your weekly schedule</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  instructions: {
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.large,
    padding: spacing.modal.padding,
    marginBottom: spacing.massive,
  },
  instructionsTitle: {
    fontSize: fonts.size.xlarge,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  instructionsText: {
    fontSize: fonts.size.medium,
    color: colors.text.tertiary,
    marginBottom: spacing.md,
    lineHeight: fonts.lineHeight.normal,
  },
});

