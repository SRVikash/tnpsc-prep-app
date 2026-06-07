import { DarkTheme, DefaultTheme, ThemeProvider, Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import mobileAds from 'react-native-google-mobile-ads';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Keep the native splash screen visible while app initializes
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Hide the splash screen once the layout is ready
    SplashScreen.hideAsync();
    
    // Initialize Google Sign-in
    GoogleSignin.configure({
      webClientId: '563701649185-lkm4qv2uldsssgdb8nu90sc26gitscsq.apps.googleusercontent.com',
    });
    
    // Initialize Google Mobile Ads
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('Google Mobile Ads SDK initialized:', adapterStatuses);
      })
      .catch(error => {
        console.error('Google Mobile Ads SDK initialization failed:', error);
      });
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Slot />
    </ThemeProvider>
  );
}

