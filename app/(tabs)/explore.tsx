import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

import { useTolgee, useTranslate } from '@tolgee/react';
import { useEffect, useState } from 'react';

import AntDesign from '@expo/vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';

const languageData = [
  { label: 'English', value: 'en', flag: '🇺🇸' },
  { label: 'Indonesian', value: 'id', flag: '🇮🇩' },
];

const translationKeys = [
  { key: 'common.username', description: 'Username Label', expected: 'Username' },
  { key: 'asset.add_asset_inventory', description: 'Add Asset Inventory', expected: 'Add Asset to Inventory' },
  { key: 'common.password', description: 'Password Label', expected: 'Password' },
  { key: 'asset.asset_inventory_list', description: 'Label asset inventory list', expected: 'ID: Daftar Inventarisasi Aset EN: Asset Inventory List' },
  { key: 'asset.asset_min_temperature', description: 'Label asset min temperature', expected: 'ID: Suhu Minimum Aset (°C), EN: Asset Min Temperature (°C)' },
];

interface TranslationResult {
  value: string;
  isFromServer: boolean;
  isFallback: boolean;
  isExpected: boolean;
}

type TranslationResults = Record<string, TranslationResult>;

export default function TolgeeTestScreen() {
  const { t, isLoading } = useTranslate();
  const tolgee = useTolgee();
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isFocus, setIsFocus] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('checking');
  const [translationResults, setTranslationResults] = useState<TranslationResults>({});

  // Monitor Tolgee status
  useEffect(() => {
    if (tolgee) {
      const currentLang = tolgee.getLanguage() || 'en';
      setSelectedLanguage(currentLang);
      
      // Test all translation keys
      const results: TranslationResults = {};
      translationKeys.forEach(({ key, expected }) => {
        const translation = t(key, `Missing: ${key}`);
        results[key] = {
          value: translation,
          isFromServer: translation !== `Missing: ${key}` && translation !== expected,
          isFallback: translation === `Missing: ${key}`,
          isExpected: translation === expected
        };
      });
      setTranslationResults(results);
      
      // Determine connection status
      const hasServerTranslations = Object.values(results).some((result: TranslationResult) => result.isFromServer || result.isExpected);
      setConnectionStatus(hasServerTranslations ? 'connected' : 'fallback');
    }
  }, [t, tolgee, isLoading, selectedLanguage]);

  const changeLanguage = async (lang: string) => {
    if (tolgee) {
      try {
        await tolgee.changeLanguage(lang);
        setSelectedLanguage(lang);
        console.log(`🌐 Language changed to: ${lang}`);
      } catch (error) {
        console.error('Failed to change language:', error);
        Alert.alert('Error', 'Failed to change language');
      }
    }
  };

  const testConnection = async () => {
    setConnectionStatus('checking');
    try {
      const response = await fetch('http://translation.badr.co.id/projects/6/translations/en', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer tgpak_gzpw6mtsmj2dg5dkgbytq5tcmizgiy3novrdg3ltmv2wg`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.status === 200) {
        setConnectionStatus('connected');
        Alert.alert('Success', 'Server connection successful!');
      } else {
        setConnectionStatus('error');
        Alert.alert('Error', `Server returned status: ${response.status}`);
      }
    } catch (error) {
      setConnectionStatus('error');
      Alert.alert('Error', 'Failed to connect to server');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return '#4CAF50';
      case 'checking': return '#FF9800';
      case 'error': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'connected': return 'Connected to Server';
      case 'checking': return 'Checking Connection...';
      case 'error': return 'Connection Failed';
      default: return 'Using Fallback';
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E3F2FD', dark: '#1A237E' }}
      headerImage={
        <IconSymbol 
          size={280} 
          color="#2196F3" 
          name="globe.americas" 
          style={styles.headerImage} 
        />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">🌐 Tolgee Translation Test</ThemedText>
      </ThemedView>

      {/* Connection Status Card */}
      <ThemedView style={[styles.statusCard, { borderLeftColor: getStatusColor(connectionStatus) }]}>
        <View style={styles.statusHeader}>
          <ThemedText type="subtitle">Connection Status</ThemedText>
          <TouchableOpacity style={styles.testButton} onPress={testConnection}>
            <AntDesign name="reload" size={16} color="white" />
            <ThemedText style={styles.testButtonText}>Test</ThemedText>
          </TouchableOpacity>
        </View>
        <ThemedText style={[styles.statusText, { color: getStatusColor(connectionStatus) }]}>
          {getStatusText(connectionStatus)}
        </ThemedText>
        <ThemedText style={styles.statusDetail}>
          Loading: {isLoading ? 'Yes' : 'No'} | Current Language: {selectedLanguage}
        </ThemedText>
      </ThemedView>

      {/* Language Selector */}
      <ThemedView style={styles.languageCard}>
        <ThemedText type="subtitle">Language Selection</ThemedText>
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: '#2196F3' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={languageData}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder="Select Language"
          value={selectedLanguage}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            changeLanguage(item.value);
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={styles.icon}
              color={isFocus ? '#2196F3' : '#666'}
              name="global"
              size={20}
            />
          )}
          renderItem={(item) => (
            <View style={styles.dropdownItem}>
              <ThemedText style={styles.flagText}>{item.flag}</ThemedText>
              <ThemedText style={styles.languageText}>{item.label}</ThemedText>
            </View>
          )}
        />
      </ThemedView>

      {/* Quick Language Buttons */}
      <ThemedView style={styles.quickButtonsCard}>
        <ThemedText type="subtitle">Quick Switch</ThemedText>
        <View style={styles.languageButtons}>
          {languageData.map((lang) => (
            <TouchableOpacity 
              key={lang.value}
              style={[
                styles.languageButton, 
                selectedLanguage === lang.value && styles.activeLanguageButton
              ]} 
              onPress={() => changeLanguage(lang.value)}
            >
              <ThemedText style={styles.flagEmoji}>{lang.flag}</ThemedText>
              <ThemedText style={[
                styles.buttonText,
                selectedLanguage === lang.value && styles.activeButtonText
              ]}>
                {lang.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Translation Results */}
      <ThemedView style={styles.translationsCard}>
        <ThemedText type="subtitle">Translation Results</ThemedText>
        <ScrollView style={styles.translationsList}>
          {translationKeys.map(({ key, description, expected }) => {
            const result = translationResults[key];
            const translation = result?.value || 'Loading...';
            const status = result?.isExpected ? 'expected' : 
                          result?.isFromServer ? 'server' : 
                          result?.isFallback ? 'fallback' : 'unknown';
            
            return (
              <View key={key} style={styles.translationItem}>
                <View style={styles.translationHeader}>
                  <ThemedText style={styles.translationKey}>{key}</ThemedText>
                  <View style={[styles.statusBadge, { backgroundColor: getTranslationStatusColor(status) }]}>
                    <ThemedText style={styles.statusBadgeText}>{status.toUpperCase()}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.translationDescription}>{description}</ThemedText>
                <ThemedText style={styles.translationValue}>&ldquo;{translation}&rdquo;</ThemedText>
                <ThemedText style={styles.expectedValue}>Expected: &ldquo;{expected}&rdquo;</ThemedText>
              </View>
            );
          })}
        </ScrollView>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const getTranslationStatusColor = (status: string) => {
  switch (status) {
    case 'expected': return '#4CAF50';
    case 'server': return '#2196F3';
    case 'fallback': return '#FF9800';
    default: return '#9E9E9E';
  }
};

const styles = StyleSheet.create({
  headerImage: {
    color: '#2196F3',
    bottom: -40,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  statusCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    backgroundColor: 'rgba(33, 150, 243, 0.05)',
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  testButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusDetail: {
    fontSize: 12,
    opacity: 0.7,
  },
  languageCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.05)',
  },
  quickButtonsCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 152, 0, 0.05)',
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  languageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0E0E0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  activeLanguageButton: {
    backgroundColor: '#2196F3',
  },
  flagEmoji: {
    fontSize: 18,
  },
  buttonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
  },
  activeButtonText: {
    color: 'white',
  },
  translationsCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(156, 39, 176, 0.05)',
  },
  translationsList: {
    marginTop: 12,
    maxHeight: 400,
  },
  translationItem: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  translationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  translationKey: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  translationDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  translationValue: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  expectedValue: {
    fontSize: 12,
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  dropdown: {
    height: 50,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 12,
    backgroundColor: 'white',
  },
  icon: {
    marginRight: 8,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#999',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#333',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  flagText: {
    fontSize: 18,
  },
  languageText: {
    fontSize: 16,
  },
});


