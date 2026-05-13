import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Pantallas
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import RegisterScreen from '../screens/RegisterScreen';
import UsersScreen from '../screens/UsersScreen';
import ProfileScreen from '../components/ui/ProfileScreen';
import CreateUserScreen from '../screens/CreateUserScreen';
import ComponentsShowcaseScreen from '../screens/components'

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator iinitialRouteName="Profile">
      <Stack.Screen
        name="Components"
        component={ComponentsShowcaseScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
  name="Profile"
  component={ProfileScreen}
  options={{ headerShown: false }}
/>

      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />

      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Crear Cuenta' }}
      />

      <Stack.Screen
        name="Users"
        component={UsersScreen}
        options={{ title: 'Usuarios' }}
      />
      <Stack.Screen 
        name="CreateUser" 
        component={CreateUserScreen} 
        options={{ title: 'Crear usuario' }}
      />
      </Stack.Navigator>
  );
}