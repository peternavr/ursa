import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { NavigationProps } from '@/types/navigation';
import { useApp } from '@/contexts/AppContext';

type Props = NavigationProps<'UrsaMode'>;

const UrsaModeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { setUrsaMode } = useApp();
  const [showExitModal, setShowExitModal] = useState(false);
  const [pin, setPin] = useState('');
  const { childId } = route.params;

  const PARENT_PIN = '1234'; // Mock PIN for demo

  const handleScanBook = () => {
    navigation.navigate('NFCScan', { childId });
  };

  const handleExitAttempt = () => {
    setShowExitModal(true);
  };

  const handleExitConfirm = () => {
    if (pin === PARENT_PIN) {
      setUrsaMode(false);
      setShowExitModal(false);
      navigation.navigate('ParentDashboard');
    } else {
      Alert.alert('Incorrect PIN', 'Please try again');
      setPin('');
    }
  };

  const handleCancelExit = () => {
    setShowExitModal(false);
    setPin('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.exitButton}
          onPress={handleExitAttempt}
        >
          <Text style={styles.exitIcon}>👨‍👩‍👧</Text>
        </TouchableOpacity>

        <View style={styles.mascotContainer}>
          <View style={styles.mascotPlaceholder}>
            <Text style={styles.mascotEmoji}>🐻</Text>
          </View>
          <Text style={styles.mascotName}>Hi! I'm Ursa!</Text>
        </View>

        <Text style={styles.instruction}>
          Tap a book to start reading!
        </Text>

        <TouchableOpacity 
          style={styles.scanButton}
          onPress={handleScanBook}
        >
          <Text style={styles.scanIcon}>📖</Text>
          <Text style={styles.scanText}>Tap Your Book</Text>
        </TouchableOpacity>

        <View style={styles.decorations}>
          <Text style={styles.decoration}>⭐</Text>
          <Text style={styles.decoration}>🌟</Text>
          <Text style={styles.decoration}>✨</Text>
        </View>
      </View>

      <Modal
        visible={showExitModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Parent PIN Required</Text>
            <Text style={styles.modalSubtitle}>
              Enter PIN to exit Ursa Mode
            </Text>
            
            <TextInput
              style={styles.pinInput}
              value={pin}
              onChangeText={setPin}
              keyboardType="numeric"
              secureTextEntry
              placeholder="Enter 4-digit PIN"
              maxLength={4}
              autoFocus
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.modalButtonCancel}
                onPress={handleCancelExit}
              >
                <Text style={styles.modalButtonCancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[
                  styles.modalButtonConfirm,
                  pin.length !== 4 && styles.modalButtonDisabled
                ]}
                onPress={handleExitConfirm}
                disabled={pin.length !== 4}
              >
                <Text style={styles.modalButtonConfirmText}>Exit</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.demoNote}>Demo PIN: 1234</Text>
          </View>
        </View>
      </Modal>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  exitButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exitIcon: {
    fontSize: 32,
  },
  mascotContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mascotPlaceholder: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  mascotEmoji: {
    fontSize: 80,
  },
  mascotName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5D4037',
  },
  instruction: {
    fontSize: 24,
    color: '#5D4037',
    textAlign: 'center',
    marginBottom: 40,
  },
  scanButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 48,
    paddingVertical: 24,
    borderRadius: 100,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  scanIcon: {
    fontSize: 64,
    marginBottom: 8,
  },
  scanText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  decorations: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    gap: 20,
  },
  decoration: {
    fontSize: 32,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: '80%',
    maxWidth: 320,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
  },
  pinInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButtonCancel: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4A90E2',
    alignItems: 'center',
  },
  modalButtonCancelText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '600',
  },
  modalButtonConfirm: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
  },
  modalButtonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  modalButtonConfirmText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  demoNote: {
    fontSize: 12,
    color: '#999999',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default UrsaModeScreen;