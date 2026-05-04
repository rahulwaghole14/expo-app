import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Keychain from 'react-native-keychain';

import LoginScreen from '../screens/LoginScreen';
import RegistrationScreen from '../screens/RegistrationScreen';
import VisitorFormScreen from '../screens/VisitorFormScreen';

export type RootStackParamList = {
  Login: undefined;
  Registration: undefined;
  VisitorForm: { user: any; token?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList>('Login');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const credentials = await Keychain.getGenericPassword();
        if (credentials) {
          console.log('✅ Session found, parsing user data...');
          const userData = JSON.parse(credentials.username);
          const token = credentials.password;
          
          setUser(userData);
          setInitialRoute('VisitorForm');
        }
      } catch (error) {
        console.log('❌ No session found or data invalid:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#1e3a8a" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#1e3a8a',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Registration"
          component={RegistrationScreen}
          options={{ title: 'Create Account' }}
        />
        <Stack.Screen
          name="VisitorForm"
          component={VisitorFormScreen}
          options={{ title: 'Visitor Registration' }}
          initialParams={user ? { user: user } : undefined}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;