// Importamos React y el hook useState para manejar estado local
import React, { useState } from 'react';

// Importamos componentes básicos de React Native

import { View, FlatList } from 'react-native';

// Importamos componentes visuales de React Native Paper
import { Card, Button, List, Text } from 'react-native-paper';

// Importamos los estilos
import { styles } from './HomeScreen.styles';

// Componente principal de la pantalla Home
export default function HomeScreen() {

  // Estado local que indica si el usuario está trabajando
  // false = no ha fichado
  // true = está en jornada
  const [isClockedIn, setIsClockedIn] = useState(false);

  // Datos de prueba para el historial
  const mockHistory = [
    {
      id: '1',
      date: '2026-03-20',
      checkIn: '08:00',
      checkOut: '16:00',
      duration: '8h 00m',
    },
    {
      id: '2',
      date: '2026-03-21',
      checkIn: '08:15',
      checkOut: '16:10',
      duration: '7h 55m',
    },
    {
      id: '3',
      date: '2026-03-22',
      checkIn: '07:58',
      checkOut: '16:05',
      duration: '8h 07m',
    },
    {
      id: '4',
      date: '2026-03-23',
      checkIn: '08:05',
      checkOut: '15:55',
      duration: '7h 50m',
    },
  ];

  // Función que alterna el estado de fichaje
  // Si estaba trabajando → pasa a no trabajar
  // Si no estaba → inicia jornada
  const handleClockToggle = () => {
    setIsClockedIn(!isClockedIn);
  };

  // Función que renderiza cada elemento del historial
  const renderHistoryItem = ({ item }) => (
    <Card style={styles.historyCard}>
      <Card.Content>
        <List.Item
        title={`Fecha: ${item.date}`}
        description={`Entrada: ${item.checkIn} | Salida: ${item.checkOut} | Jornada: ${item.duration}`}
        titleStyle={{ color: '#1E293B', fontWeight: 'bold' }}
        descriptionStyle={{ color: '#475569' }}
        left={() => <List.Icon icon="calendar-clock" color="#3B82F6" />}
      />

      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>

      {/* Título principal */}
      <Text variant="headlineMedium" style={styles.title}>
        Panel de Fichaje
      </Text>

      {/* CARD SUPERIOR (SECCIÓN DE FICHAJE) */}
      <Card style={styles.clockCard}>
        <Card.Content>

          {/* Título de la tarjeta */}
          <Text variant="titleLarge" style={styles.cardTitle}>
            Estado de jornada
          </Text>

          {/* Texto que cambia según el estado */}
          <Text variant="bodyMedium" style={styles.statusText}>
             <Text style={{ color: isClockedIn ? 'green' : 'red' }}>
            {isClockedIn
              ? 'Actualmente tu jornada laboral está ACTIVA.'
              : 'No has iniciado tu jornada aún.'}
              </Text>
          </Text>

          {/* Botón principal */}
         <Button
          mode="contained"
          textColor="#FFFFFF"
          onPress={handleClockToggle}
          style={[
            styles.clockButton,
            { backgroundColor: isClockedIn ? '#d33333' : '#3B82F6' }
          ]}>

            {/* Texto dinámico del botón */}
            {isClockedIn ? 'Registrar Salida' : 'Registrar Entrada'}
          </Button>
        </Card.Content>
      </Card>

      {/* TÍTULO DEL HISTORIAL */}
      <Text variant="titleLarge" style={styles.historyTitle}>
        Historial de fichajes
      </Text>

      {/* LISTA DE HISTORIAL */}
      <FlatList

        // Datos que se van a renderizar
        data={mockHistory}

        // Clave única por elemento
        keyExtractor={(item) => item.id}

        // Función que pinta cada elemento
        renderItem={renderHistoryItem}

        // Estilo del contenedor de la lista
        contentContainerStyle={styles.listContent}

        // Oculta barra lateral
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}