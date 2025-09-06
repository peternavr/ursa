import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '@/types/navigation';

// Import screens
import WelcomeScreen from '@screens/onboarding/WelcomeScreen';
import CreateAccountScreen from '@screens/onboarding/CreateAccountScreen';
import NFCSetupScreen from '@screens/onboarding/NFCSetupScreen';
import COPPAGateScreen from '@screens/onboarding/COPPAGateScreen';
import ParentDashboard from '@screens/parent/ParentDashboard';
import BookLibraryScreen from '@screens/parent/BookLibraryScreen';
import AddBookScreen from '@screens/parent/AddBookScreen';
import ChildProfilesScreen from '@screens/parent/ChildProfilesScreen';
import SessionHistoryScreen from '@screens/parent/SessionHistoryScreen';
import UrsaModeScreen from '@screens/child/UrsaModeScreen';
import NFCScanScreen from '@screens/child/NFCScanScreen';

const Stack = createStackNavigator<RootStackParamList>();

interface RootNavigatorProps {
  isOnboarded: boolean;
  isUrsaMode: boolean;
}

const RootNavigator: React.FC<RootNavigatorProps> = ({ 
  isOnboarded, 
  isUrsaMode 
}) => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: !isUrsaMode, // Disable gestures in child mode
        }}
      >
        {!isOnboarded ? (
          // Onboarding Flow
          <Stack.Group>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
            <Stack.Screen name="COPPAGate" component={COPPAGateScreen} />
            <Stack.Screen name="NFCSetup" component={NFCSetupScreen} />
          </Stack.Group>
        ) : isUrsaMode ? (
          // Child Mode (Locked)
          <Stack.Group>
            <Stack.Screen 
              name="UrsaMode" 
              component={UrsaModeScreen}
              options={{
                gestureEnabled: false,
                headerShown: false,
              }}
            />
            <Stack.Screen 
              name="NFCScan" 
              component={NFCScanScreen}
              options={{
                gestureEnabled: false,
                headerShown: false,
              }}
            />
          </Stack.Group>
        ) : (
          // Parent Mode
          <Stack.Group>
            <Stack.Screen name="ParentDashboard" component={ParentDashboard} />
            <Stack.Screen name="BookLibrary" component={BookLibraryScreen} />
            <Stack.Screen name="AddBook" component={AddBookScreen} />
            <Stack.Screen name="ChildProfiles" component={ChildProfilesScreen} />
            <Stack.Screen name="SessionHistory" component={SessionHistoryScreen} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;