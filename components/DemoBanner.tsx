import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

// Shown on every wallet screen until real key management and signing exist.
export const DemoBanner: React.FC = () => (
  <View style={styles.container} accessibilityRole="alert">
    <Text style={styles.text}>DEMO — SIMULATED DATA, NOT A REAL WALLET</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.yellowWarning,
    paddingVertical: 5,
    paddingHorizontal: 12,
    flexShrink: 0,
  },
  text: {
    fontFamily: 'System',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.bgPrimary,
    textAlign: 'center',
  },
});
