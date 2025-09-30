import { StyleSheet, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

import { useTolgee, useTranslate } from '@tolgee/react';
import { useState } from 'react';

import AntDesign from '@expo/vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';

const data = [
  { label: 'Item 1', value: '1' },
  { label: 'Item 2', value: '2' },
  { label: 'Item 3', value: '3' },
  { label: 'Item 4', value: '4' },
  { label: 'Item 5', value: '5' },
  { label: 'Item 6', value: '6' },
  { label: 'Item 7', value: '7' },
  { label: 'Item 8', value: '8' },  
];

export default function TabTwoScreen() {
  const { t, isLoading } = useTranslate();
  const tolgee = useTolgee();
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [lang, setLang] = useState(tolgee.getPendingLanguage());


  // Simple debug logging
  // useEffect(() => {
  //   if (!isLoading) {
  //     const username = t('common.username', 'Default Username');
  //     console.log('🔍 Translation Status:', {
  //       isLoading,
  //       currentLanguage: tolgee?.getLanguage(),
  //       username,
  //       isFromServer: username === 'Usernamexyz',
  //       isFallback: username === 'Default Username'
  //     });
  //   }
  // }, [isLoading, t, tolgee]);

  const changeLanguage = (lang: string) => {
    if (tolgee) {
      tolgee.changeLanguage(lang);
      console.log(`🌐 Language changed to: ${lang}`);
      tolgee.on('update', () => {
        console.log('🔄 TOLGEE UPDATE: Translations have been updated');
      })
    }
    setLang(tolgee.getPendingLanguage());
  };

  console.log('==== Current language:', tolgee.getPendingLanguage());

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={<IconSymbol size={310} color="#808080" name="chevron.left.forwardslash.chevron.right" style={styles.headerImage} />}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Explore</ThemedText>
      </ThemedView>

      <ThemedView style={styles.exampleContainer}>
        <ThemedText type="subtitle">Translation Test</ThemedText>
        <ThemedText>
          Title: {t('asset.add_asset_inventory')}
        </ThemedText>
        <ThemedText type="default">
          Loading: {isLoading ? 'Yes' : 'No'}
        </ThemedText>
        <ThemedText type="default">
          Current Language: {lang}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.languageButtons}>
        <TouchableOpacity 
          style={styles.languageButton} 
          onPress={() => changeLanguage('en')}
        >
          <ThemedText style={styles.buttonText}>English</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.languageButton} 
          onPress={() => changeLanguage('id')}
        >
          <ThemedText style={styles.buttonText}>Indonesian</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.dropdownContainer}>
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={data}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? 'Select item' : '...'}
          searchPlaceholder="Search..."
          value={value}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={item => {
            setValue(item.value);
            setIsFocus(false);
          }}
          renderLeftIcon={() => (
            <AntDesign
              style={styles.icon}
              color={isFocus ? 'blue' : 'black'}
              name="Safety"
              size={20}
            />
          )}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  exampleContainer: {
    padding: 16,
    gap: 8,
    marginBottom: 16,
  },
  dropdownContainer: {
    padding: 16,
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10,
    paddingHorizontal: 16,
  },
  languageButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  dropdown: {
    margin: 16,
    height: 50,
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});


