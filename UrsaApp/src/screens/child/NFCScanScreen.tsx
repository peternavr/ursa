import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NavigationProps } from '@/types/navigation';

type Props = NavigationProps<'NFCScan'>;

const NFCScanScreen: React.FC<Props> = ({ navigation, route }) => {
  const { childId } = route.params;

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>⬅️</Text>
        </TouchableOpacity>
        
        <View style={styles.scanArea}>
          <Text style={styles.scanIcon}>📱</Text>
          <Text style={styles.title}>Hold Book Near Phone</Text>
          <Text style={styles.subtitle}>
            Waiting for NFC tag...
          </Text>
        </View>
        
        <View style={styles.animation}>
          <Text style={styles.wave}>〰️</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE5CC',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 32,
  },
  scanArea: {
    alignItems: 'center',
  },
  scanIcon: {
    fontSize: 120,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#8D6E63',
  },
  animation: {
    marginTop: 40,
  },
  wave: {
    fontSize: 48,
  },
});

export default NFCScanScreen;