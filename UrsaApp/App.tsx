import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/contexts/AppContext';
import RootNavigator from './src/navigation/RootNavigator';
import NfcManager from 'react-native-nfc-manager';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize NFC Manager
    NfcManager.start()
      .then(() => console.log('NFC Manager started'))
      .catch((error) => console.warn('NFC not supported', error));

    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#1a1a1a' : '#ffffff'}
      />
      <AppProvider>
        <AppContent />
      </AppProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const { appState, authState } = useApp();

  if (appState.isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading Ursa...</Text>
      </View>
    );
  }

  return (
    <RootNavigator 
      isOnboarded={appState.isOnboarded}
      isUrsaMode={authState.isUrsaMode}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
  },
  loadingText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default App;