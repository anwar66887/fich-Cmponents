
import React from 'react';
// Importa el sistema de navegación tipo "stack" de pantallas en pila
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importa las pantallas
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

// Crea el navegador tipo stack como una pila: una pantalla encima de otra
const Stack = createNativeStackNavigator();

// Definimos la navegación de la app
export default function AppNavigator() {
  return (

    // Contenedor del stack
    <Stack.Navigator initialRouteName="Login">

      {/* Pantalla de Login */}
      <Stack.Screen 
        name="Login"
        component={LoginScreen} // componente que se renderiza
        options={{ headerShown: false }} // oculta la barra superior
      />

      {/* Pantalla de Home */}
      <Stack.Screen 
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />

      {/* Pantalla de Recuperación de Contraseña */}
      <Stack.Screen 
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
}