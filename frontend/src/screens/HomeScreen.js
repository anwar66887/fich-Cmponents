import React, { useContext } from 'react';
import { View, Alert } from 'react-native';
import { Text, ActivityIndicator, Button } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import UserDashboard from '../components/dashboard/UserDashboard';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import { styles } from './HomeScreen.styles';

export default function HomeScreen({ navigation }) {
  const { rol, loading, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Seguro que quieres cerrar sesión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              navigation.replace('Login');
            } catch (err) {
              Alert.alert('Error', 'No se pudo cerrar sesión.');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 12 }}>Cargando sesión...</Text>
      </View>
    );
  }

  if (!rol) {
    return (
      <View style={styles.container}>
        <Text>No se pudo determinar el rol del usuario.</Text>
        <Button mode="text" onPress={handleLogout} style={{ marginTop: 16 }}>
          Cerrar sesión
        </Button>
      </View>
    );
  }

  return rol === 'admin' ? (
    <AdminDashboard navigation={navigation} onLogout={handleLogout} />
  ) : (
    <UserDashboard navigation={navigation} onLogout={handleLogout} />
  );
}