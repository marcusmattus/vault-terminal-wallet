import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { AppStatusBar, ScreenHeader, NoReceiveAddress, BottomNav } from '../components';
import { Colors } from '../constants/colors';

export default function Receive() {
  const router = useRouter();

  const handleNavigate = (screen: string) => {
    router.push(`/${screen === 'wallet' ? '' : screen}`);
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
        <NoReceiveAddress />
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
    gap: 14,
  },
});
