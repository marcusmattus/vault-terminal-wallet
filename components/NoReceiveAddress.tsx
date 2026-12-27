import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { TerminalCard } from './TerminalCard';
import { Colors } from '../constants/colors';

// Replaces the QR code and address. The demo holds no keys, so any address
// shown here would belong to someone else and funds sent to it would be lost.
export const NoReceiveAddress: React.FC = () => (
  <TerminalCard warn>
    <Text style={styles.title}>NO RECEIVE ADDRESS</Text>
    <Text style={styles.body}>
      This demo has no wallet keys, so it cannot receive crypto. Do not send funds to this app.
    </Text>
  </TerminalCard>
);

const styles = StyleSheet.create({
  title: {
    fontFamily: 'System',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.yellowWarning,
    marginBottom: 8,
  },
  body: {
    fontFamily: 'System',
    fontSize: 12,
    lineHeight: 18,
    color: Colors.textMuted,
  },
});
