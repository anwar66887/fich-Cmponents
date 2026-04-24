import React, { useEffect, useState, useContext } from 'react';
import { View, FlatList, Alert } from 'react-native';
import { Card, Button, List, Text, ActivityIndicator } from 'react-native-paper';
import { styles } from './HomeScreen.styles';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config/environment';

export default function HomeScreen({ navigation }) {
  const { token, logout } = useContext(AuthContext);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingClock, setLoadingClock] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      loadHistory();
    }
  }, [token]);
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

 const loadHistory = async () => {
  try {
    setLoadingHistory(true);
    setError('');

    if (!token) {
      return;
    }

    const response = await fetch(`${API_URL}/fichaje/historial`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (response.status === 404) {
      setHistory([]);
      setIsClockedIn(false);
      return;
    }

    if (!response.ok) {
      throw new Error(result.message || 'Error al cargar historial');
    }

    const historial = result.data || [];
    setHistory(historial);

    const ultimo = historial[0];

    if (ultimo && !ultimo.fecha_hora_salida) {
      setIsClockedIn(true);
    } else {
      setIsClockedIn(false);
    }
  } catch (err) {
    setError(err.message || 'Error al cargar historial');
  } finally {
    setLoadingHistory(false);
  }
  };

  const handleClockToggle = async () => {
  try {
    setLoadingClock(true);
    setError('');

    if (!token) {
      throw new Error('No se encontró el token de autenticación.');
    }

    const response = await fetch(`${API_URL}/fichaje`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Error al fichar');
    }

    if (result.action === 'check-in') {
      setIsClockedIn(true);
      Alert.alert('Éxito', 'Entrada registrada correctamente');
    } else if (result.action === 'check-out') {
      setIsClockedIn(false);
      Alert.alert('Éxito', 'Salida registrada correctamente');
    } else {
      Alert.alert('Éxito', result.message || 'Fichaje registrado correctamente');
    }

    await loadHistory();
  } catch (err) {
    setError(err.message || 'Ha ocurrido un error');
    Alert.alert('Error', err.message || 'Ha ocurrido un error');
  } finally {
    setLoadingClock(false);
  }
};

  const formatFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';

    const fechaObjeto = new Date(fecha);

    if (isNaN(fechaObjeto.getTime())) {
      return fecha;
    }

    return fechaObjeto.toLocaleDateString('es-ES');
  };

  const formatHora = (fecha) => {
    if (!fecha) return '--';

    const fechaObjeto = new Date(fecha);

    if (isNaN(fechaObjeto.getTime())) {
      return fecha;
    }

    return fechaObjeto.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calcularDuracion = (entrada, salida) => {
    if (!entrada || !salida) return '--';

    const fechaEntrada = new Date(entrada);
    const fechaSalida = new Date(salida);

    if (isNaN(fechaEntrada.getTime()) || isNaN(fechaSalida.getTime())) {
      return '--';
    }

    const diferenciaMs = fechaSalida - fechaEntrada;
    const horas = Math.floor(diferenciaMs / (1000 * 60 * 60));
    const minutos = Math.floor((diferenciaMs % (1000 * 60 * 60)) / (1000 * 60));

    return `${horas}h ${minutos}m`;
  };

  const renderHistoryItem = ({ item }) => (
    <Card style={styles.historyCard}>
      <Card.Content>
        <List.Item
          title={`Fecha: ${formatFecha(item.fecha_hora_entrada)}`}
          description={`Entrada: ${formatHora(item.fecha_hora_entrada)} | Salida: ${formatHora(item.fecha_hora_salida)} | Jornada: ${calcularDuracion(item.fecha_hora_entrada, item.fecha_hora_salida)}`}
          titleStyle={{ color: '#1E293B', fontWeight: 'bold' }}
          descriptionStyle={{ color: '#475569' }}
          left={() => <List.Icon icon="calendar-clock" color="#3B82F6" />}
        />
      </Card.Content>
    </Card>
  );
    
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Panel de Fichaje
      </Text>
      
     <Button
        mode="outlined"
        onPress={handleLogout}
        style={{ marginBottom: 16, alignSelf: 'center' }}
        textColor="#F8FAFC"
      >
        Cerrar sesión
      </Button>

      <Card style={styles.clockCard}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.cardTitle}>
            Estado de jornada
          </Text>

          <Text variant="bodyMedium" style={styles.statusText}>
            <Text style={{ color: isClockedIn ? 'green' : 'red' }}>
              {isClockedIn
                ? 'Actualmente tu jornada laboral está ACTIVA.'
                : 'No has iniciado tu jornada aún.'}
            </Text>
          </Text>

          <Button
            mode="contained"
            textColor="#FFFFFF"
            onPress={handleClockToggle}
            disabled={loadingClock}
            style={[
              styles.clockButton,
              { backgroundColor: isClockedIn ? '#d33333' : '#3B82F6' },
            ]}
          >
            {loadingClock
              ? 'Procesando...'
              : isClockedIn
              ? 'Registrar Salida'
              : 'Registrar Entrada'}
          </Button>
        </Card.Content>
      </Card>

      <Text variant="titleLarge" style={styles.historyTitle}>
        Historial de fichajes
      </Text>

      {error ? (
        <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>
      ) : null}

      {loadingHistory ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item, index) =>
            item.id?.toString() ||
            item._id?.toString() ||
            index.toString()
          }
          renderItem={renderHistoryItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              No hay fichajes registrados todavía.
            </Text>
          }
        />
      )}
    </View>
  );
}