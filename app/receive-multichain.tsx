import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { AppStatusBar, ScreenHeader, TerminalCard, NoReceiveAddress, BottomNav, ChainSelector } from '../components';
import { useMultiChainStore } from '../store/multiChainStore';
import { Colors } from '../constants/colors';

export default function ReceiveMultiChain() {
  const router = useRouter();
  const { getActiveChain } = useMultiChainStore();

  const activeChain = getActiveChain();

  const handleNavigate = (screen: string) => {
    router.push(`/${screen === 'wallet' ? 'index-multichain' : screen}`);
  };

  return (
    <View style={styles.container}>
      <AppStatusBar />
      <ScreenHeader
        title="Receive Crypto"
        subtitle="> unavailable in demo"
        onBack={() => router.back()}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Chain Selector */}
        <ChainSelector showBalance />

        <NoReceiveAddress />

        {/* Chain-Specific Info */}
        <TerminalCard>
          <Text style={styles.sectionLabel}>NETWORK DETAILS</Text>

          {[
            ['Network', activeChain.name],
            ['Chain Type', activeChain.type],
            ['Symbol', activeChain.symbol],
            ['Decimals', activeChain.decimals.toString()],
            ...(activeChain.chainId ? [['Chain ID', activeChain.chainId.toString()]] : []),
          ].map(([key, value]) => (
            <View key={key} style={styles.detailRow}>
              <Text style={styles.detailKey}>{key}</Text>
              <Text style={styles.detailValue}>{value}</Text>
            </View>
          ))}
        </TerminalCard>
      </ScrollView>

      <BottomNav active="wallet" onNavigate={handleNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 14,
    gap: 12,
  },
  sectionLabel: {
    fontFamily: 'System',
    fontSize: 9,
    color: Colors.textDim,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  detailKey: {
    fontFamily: 'System',
    fontSize: 10,
    color: Colors.textDim,
    letterSpacing: 0.5,
  },
  detailValue: {
    fontFamily: 'System',
    fontSize: 11,
    color: Colors.white,
    fontWeight: '600',
  },
});
