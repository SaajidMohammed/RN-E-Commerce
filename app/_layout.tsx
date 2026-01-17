import { Stack, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { StoreProvider, useStore } from '../context/StoreContext';
import { Colors } from '../constants/Colors';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

function RootLayoutNav() { 
  const { user } = useStore(); 
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (navigationState?.key) {
      setIsReady(true);
    }
  }, [navigationState?.key]);

  useEffect(() => {
    // 1. Critical Guard: Wait for Router to be ready
    if (!isReady) return;

    const inAuthGroup = segments[0] === '(auth)';

    // Logic: If NO user, you MUST be in (auth). If you have a user, you MUST be in (tabs).
    const timeout = setTimeout(() => {
      if (!user && !inAuthGroup) {
        // Not logged in -> Force Login
        router.replace('/(auth)/login');
      } else if (user && inAuthGroup) {
        // Logged in -> Force Home
        router.replace('/(tabs)');
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [user, segments, isReady]);

  // If we haven't confirmed user status, we render NOTHING.
  // This prevents the "Home" screen from flickering on refresh.
  if (!isReady) {
    return null; 
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.light.headerTop },
        headerTintColor: Colors.light.text,
        headerTitleStyle: { fontWeight: 'bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="payment" options={{ title: 'Checkout' }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Product Details' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <StoreProvider>
      <StatusBar style="dark" backgroundColor={Colors.light.headerTop} />
      <RootLayoutNav />
    </StoreProvider>
  );
}