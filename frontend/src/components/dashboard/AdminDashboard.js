import React from 'react';
import { View } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { styles } from '../../screens/HomeScreen.styles';

export default function AdminDashboard({ navigation, onLogout }) {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Panel de Administración
      </Text>

  <Card style={styles.clockCard}>
    <Card.Content>
      <Text style={styles.cardTitle}>
       Gestión de Usuarios
      </Text>

      <Text style={{ marginBottom: 16, color: '#475569' }}>
        Registrar, listar, buscar y eliminar usuarios del sistema.
      </Text>

      <Button
       mode="contained"
        textColor="#FFFFFF"
        style={[styles.clockButton, { backgroundColor: '#3B82F6' }]}
        onPress={() => navigation.navigate('Users')}
      >
        Ver usuarios
      </Button>

      <Button
      mode="contained"
      textColor="#FFFFFF"
      style={[styles.clockButton, { marginTop: 10 }]}
      onPress={() => navigation.navigate('CreateUser')}
       >
        Crear usuario
      </Button>
    </Card.Content>
  </Card>

      <Card style={styles.clockCard}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.cardTitle}>
            Auditoría de Fichajes
          </Text>

          <Text variant="bodyMedium" style={{ marginBottom: 16, color: '#475569' }}>
            Consultar el historial de fichajes de otros usuarios.
          </Text>

          <Button
            mode="contained"
            textColor="#FFFFFF"
            style={[styles.clockButton, { backgroundColor: '#3B82F6' }]}
            onPress={() => console.log('Ir a auditoría')}
          >
            Ver historial
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.clockCard}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.cardTitle}>
            Centros de Trabajo
          </Text>

          <Text variant="bodyMedium" style={{ marginBottom: 16, color: '#475569' }}>
            Crear centros y consultar los centros registrados.
          </Text>

          <Button
            mode="contained"
            textColor="#FFFFFF"
            style={[styles.clockButton, { backgroundColor: '#3B82F6' }]}
            onPress={() => console.log('Ir a centros')}
          >
            Gestionar centros
          </Button>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={onLogout}
        style={{
        marginTop: 10,
        backgroundColor: '#d33333',
      }}
    textColor="#FFFFFF"
    >
  Cerrar sesión
</Button>
    </View>
  );
}