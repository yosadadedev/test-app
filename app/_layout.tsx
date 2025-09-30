import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { DevTools, FormatSimple, Tolgee, TolgeeProvider } from '@tolgee/react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { tolgeeConfig } from '../tolgee.config';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Log Tolgee configuration before initialization
console.log('🚀 TOLGEE INITIALIZATION:', {
  apiUrl: tolgeeConfig.apiUrl,
  projectId: tolgeeConfig.projectId,
  defaultLanguage: tolgeeConfig.defaultLanguage,
  fallbackLanguage: tolgeeConfig.fallbackLanguage,
  hasApiKey: !!tolgeeConfig.apiKey,
  timestamp: new Date().toISOString()
});

// Initialize Tolgee instance with proper error handling
export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .init({
    language: tolgeeConfig.defaultLanguage,
    apiUrl: tolgeeConfig.apiUrl,
    apiKey: tolgeeConfig.apiKey,
    projectId: tolgeeConfig.projectId,
    fallbackLanguage: tolgeeConfig.fallbackLanguage,
  })

// Add event listeners after initialization
tolgee.on('error', (error) => {
  console.log('❌ TOLGEE ERROR:', error);
});

tolgee.on('initialLoad', () => {
  console.log('🔄 TOLGEE INITIAL LOAD: Starting to load translations');
});

tolgee.on('running', () => {
  console.log('✅ TOLGEE LOADED: Translations loaded successfully');
});

tolgee.on('fetching', () => {
  console.log('🔄 TOLGEE FETCHING: Translations are being fetched');
});

tolgee.on('update', () => {
  console.log('🔄 TOLGEE UPDATE: Translations have been updated');
});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <TolgeeProvider tolgee={tolgee}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </TolgeeProvider>
  );
}
