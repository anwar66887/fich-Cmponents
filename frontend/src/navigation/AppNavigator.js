import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen            from '../screens/LoginScreen';
import RegisterScreen         from '../screens/RegisterScreen';
import TwoFactorScreen        from '../screens/TwoFactorScreen';
import TwoFactorCodeScreen    from '../screens/TwoFactorCodeScreen';
import TwoFactorSuccessScreen from '../screens/TwoFactorSuccessScreen';
import HomeScreen             from '../screens/HomeScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import UsersScreen            from '../screens/UsersScreen';
import CreateUserScreen       from '../screens/CreateUserScreen';
import ProfileScreen          from '../components/ui/ProfileScreen';
import ComponentsShowcaseScreen from '../screens/components';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      {/* ── Auth ──────────────────── */}
      <Stack.Screen name="Login"             component={LoginScreen}            />
      <Stack.Screen name="Register"          component={RegisterScreen}         />
      <Stack.Screen name="TwoFactor"         component={TwoFactorScreen}        />
      <Stack.Screen name="TwoFactorCode"     component={TwoFactorCodeScreen}    />
      <Stack.Screen name="TwoFactorSuccess"  component={TwoFactorSuccessScreen} />
      <Stack.Screen name="ForgotPassword"    component={ForgotPasswordScreen}   />

      {/* ── App ───────────────────── */}
      <Stack.Screen name="Home"       component={HomeScreen}       options={{ headerShown: true, title: 'Inicio' }} />
      <Stack.Screen name="Profile"    component={ProfileScreen}    />
      <Stack.Screen name="Users"      component={UsersScreen}      options={{ headerShown: true, title: 'Usuarios' }} />
      <Stack.Screen name="CreateUser" component={CreateUserScreen} options={{ headerShown: true, title: 'Crear usuario' }} />

      {/* ── Dev ───────────────────── */}
      <Stack.Screen name="Components" component={ComponentsShowcaseScreen} />
    </Stack.Navigator>
  );
}