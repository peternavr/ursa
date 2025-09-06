import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NavigationProps } from '@/types/navigation';

type Props = NavigationProps<'AddBook'>;

const AddBookScreen: React.FC<Props> = ({ navigation, route }) => {
  const { nfcTagId } = route.params || {};

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSaveBook = () => {
    // TODO: Implement add book logic
    navigation.navigate('BookLibrary');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBack}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Add Book</Text>
          <Text style={styles.subtitle}>
            This is a placeholder screen for adding new books to your library
          </Text>
          {nfcTagId && (
            <Text style={styles.tagInfo}>
              NFC Tag ID: {nfcTagId}
            </Text>
          )}
        </View>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>➕</Text>
          <Text style={styles.placeholderTitle}>Add Book Screen</Text>
          <Text style={styles.placeholderDescription}>
            Book creation form with title, author, ISBN search, and NFC tag mapping will be implemented here
          </Text>
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSaveBook}
        >
          <Text style={styles.saveButtonText}>Save Book</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backButton: {
    paddingVertical: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4A90E2',
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 22,
  },
  tagInfo: {
    fontSize: 14,
    color: '#4A90E2',
    marginTop: 8,
    fontWeight: '500',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  placeholderDescription: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  saveButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default AddBookScreen;