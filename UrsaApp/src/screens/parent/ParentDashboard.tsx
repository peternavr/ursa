import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { NavigationProps } from '@/types/navigation';
import { useApp } from '@/contexts/AppContext';

type Props = NavigationProps<'ParentDashboard'>;

const ParentDashboard: React.FC<Props> = ({ navigation }) => {
  const { authState, bookLibrary, setUrsaMode } = useApp();
  const { currentUser } = authState;

  const handleStartUrsaMode = () => {
    if (bookLibrary.books.length === 0) {
      Alert.alert(
        'No Books Added',
        'Please add at least one book before starting Ursa Mode',
        [{ text: 'Add Book', onPress: () => navigation.navigate('AddBook', {}) }]
      );
      return;
    }

    // For now, just enable Ursa Mode
    // In a real app, you'd select a child profile first
    setUrsaMode(true);
    navigation.navigate('UrsaMode', { childId: 'demo-child' });
  };

  const handleManageBooks = () => {
    navigation.navigate('BookLibrary');
  };

  const handleManageChildren = () => {
    navigation.navigate('ChildProfiles');
  };

  const handleAddBook = () => {
    navigation.navigate('AddBook', {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Hello, {currentUser?.name || 'Parent'}!
          </Text>
          <Text style={styles.subtitle}>
            Ready for today's reading adventure?
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.ursaModeButton}
          onPress={handleStartUrsaMode}
        >
          <Text style={styles.ursaModeIcon}>🌟</Text>
          <View style={styles.ursaModeText}>
            <Text style={styles.ursaModeTitle}>Start Ursa Mode</Text>
            <Text style={styles.ursaModeSubtitle}>
              Begin a reading session
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.quickStats}>
          <StatCard 
            icon="📚" 
            value={bookLibrary.books.length.toString()} 
            label="Books" 
          />
          <StatCard 
            icon="🏷️" 
            value={bookLibrary.nfcMappings.length.toString()} 
            label="NFC Tags" 
          />
          <StatCard 
            icon="🔥" 
            value="0" 
            label="Day Streak" 
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleAddBook}
          >
            <Text style={styles.actionIcon}>➕</Text>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Add New Book</Text>
              <Text style={styles.actionDescription}>
                Map an NFC tag to a book
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleManageBooks}
          >
            <Text style={styles.actionIcon}>📖</Text>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Book Library</Text>
              <Text style={styles.actionDescription}>
                Manage your book collection
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleManageChildren}
          >
            <Text style={styles.actionIcon}>👶</Text>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Child Profiles</Text>
              <Text style={styles.actionDescription}>
                Manage child settings
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('SessionHistory', {})}
          >
            <Text style={styles.actionIcon}>📊</Text>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Reading History</Text>
              <Text style={styles.actionDescription}>
                View past sessions and insights
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

interface StatCardProps {
  icon: string;
  value: string;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label }) => (
  <View style={styles.statCard}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
  },
  ursaModeButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  ursaModeIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  ursaModeText: {
    flex: 1,
  },
  ursaModeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  ursaModeSubtitle: {
    fontSize: 14,
    color: '#E8F0FE',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  actionIcon: {
    fontSize: 32,
    marginRight: 16,
    width: 48,
    textAlign: 'center',
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#666666',
  },
});

export default ParentDashboard;