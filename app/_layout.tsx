import '@/global.css';
import {
  Finlandica_400Regular,
  Finlandica_500Medium,
  Finlandica_600SemiBold,
  Finlandica_700Bold,
  useFonts,
} from '@expo-google-fonts/finlandica';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { patchFinlandicaDefaults } from '@/lib/fonts/finlandica';

SplashScreen.preventAutoHideAsync();
patchFinlandicaDefaults();

export default function RootLayout() {
  const scheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    Finlandica_400Regular,
    Finlandica_500Medium,
    Finlandica_600SemiBold,
    Finlandica_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="log" options={{ presentation: 'modal' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
