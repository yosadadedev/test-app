export const tolgeeConfig = {
  apiUrl: 'http://translation.badr.co.id', // ✅ HTTP bekerja
  apiKey: 'tgpak_gzpw6mtsmj2dg5dkgbytq5tcmizgiy3novrdg3ltmv2wg',
  projectId: 6,
  
  // Default language
  defaultLanguage: 'id', // ✅ Changed to English
  
  // Available languages
  availableLanguages: ['en', 'id'],
  
  // Fallback language when translation is missing
  fallbackLanguage: 'id', // ✅ Changed to English
  
  // Load translations on init
  loadingFallback: 'Loading translations...',
  
  // Development mode
  mode: __DEV__ ? 'development' : 'production',
  
  // Disable in-context editing for React Native
  enableInContextEditing: false, // Disabled for React Native compatibility
};