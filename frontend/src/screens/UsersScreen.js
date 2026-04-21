import React, { useContext, useEffect, useState } from 'react';
import { View, FlatList, Alert } from 'react-native';
import { Card, Text, ActivityIndicator, Button, List } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config/environment';
import { styles } from './HomeScreen.styles';

export default function UsersScreen({ navigation }) {
  const { user, token } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      loadUsers();
    }
  }, [token]);

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      setError('');

      const response = await fetch(`${API_URL}/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al cargar usuarios');
      }

      setUsers(result || []);
    } catch (err) {
      setError(err.message || 'Error al cargar usuarios');
    } finally {
      setLoadingUsers(false);
    }
  };

  const confirmDeleteUser = (userId, userName) => {
    Alert.alert(
      'Eliminar usuario',
      `¿Seguro que deseas eliminar a ${userName}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => handleDeleteUser(userId),
        },
      ]
    );
  };

  const handleDeleteUser = async (userId) => {
    try {
      setError('');

      const response = await fetch(`${API_URL}/users/delete/user/${userId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al eliminar usuario');
      }

     Alert.alert('Éxito', 'Usuario eliminado correctamente');
      await loadUsers();
    } catch (err) {
      setError(err.message || 'Error al eliminar usuario');
      Alert.alert('Error', err.message || 'Error al eliminar usuario');
    }
  };

  const renderUserItem = ({ item }) => (
    <Card style={styles.clockCard}>
      <Card.Content>
        <List.Item
          title={item.nombre}
          description={`Email: ${item.email} | Rol: ${item.rol}`}
          titleStyle={{ color: '#1E293B', fontWeight: 'bold' }}
          descriptionStyle={{ color: '#475569' }}
          left={() => <List.Icon icon="account" color="#3B82F6" />}
        />
    {item.id !== user?.id && (
      <Button
        mode="contained"
        textColor="#FFFFFF"
        style={[
        styles.clockButton,
        {
          backgroundColor: '#d33333',
          marginTop: 8,
        },
      ]}
      onPress={() => confirmDeleteUser(item.id, item.nombre)}
      >
      Eliminar usuario
      </Button>
    )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Gestión de Usuarios
      </Text>

      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        style={{ marginBottom: 16, borderColor: '#E2E8F0' }}
        textColor="#E2E8F0"
      >
        Volver
      </Button>

      {error ? (
        <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>
      ) : null}

      {loadingUsers ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item, index) =>
            item.id?.toString() || index.toString()
          }
          renderItem={renderUserItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              No hay usuarios registrados.
            </Text>
          }
        />
      )}
    </View>
  );
}