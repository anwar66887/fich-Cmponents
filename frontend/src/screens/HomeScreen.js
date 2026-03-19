// Importamos React (necesario para usar JSX)
import React from 'react';

// Importamos componentes básicos de React Native
import { View, StyleSheet } from 'react-native';

// Importamos componente Text de React Native Paper para mejorar el estilo
import { Text } from 'react-native-paper';

// Componente HomeScreen: pantalla mostrada despues del login
export default function HomeScreen() {
  return (

    <View style={styles.container}>

      {/* Texto grande (título) */}
      <Text variant="headlineMedium">Bienvenido</Text>

      {/* Texto secundario */}
      <Text variant="bodyLarge">
        Has iniciado sesión correctamente.
      </Text>

    </View>
  );
}

// Definición de estilos
const styles = StyleSheet.create({

  // Estilo del contenedor principal
  container: {

    flex: 1, // ocupa toda la pantalla

    justifyContent: 'center', 

    alignItems: 'center', 

    padding: 24,
  },
});