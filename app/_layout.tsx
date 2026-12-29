import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAppStore } from '../store/appStore';

export default function RootLayout() {
  const unlocked = useAppStore((state) => state.unlocked);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#050505' },
          animation: 'fade',
        }}
      >
        {/* Changing `unlocked` swaps the groups; the router then opens the first available screen. */}
        <Stack.Protected guard={!unlocked}>
          <Stack.Screen name="boot" />
          <Stack.Screen name="unlock" />
        </Stack.Protected>
        <Stack.Protected guard={unlocked}>
          <Stack.Screen name="index" />
          <Stack.Screen name="send" />
          <Stack.Screen name="receive" />
          <Stack.Screen name="kyc" />
          <Stack.Screen name="security" />
          <Stack.Screen name="index-multichain" />
          <Stack.Screen name="send-multichain" />
          <Stack.Screen name="receive-multichain" />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  );
}
