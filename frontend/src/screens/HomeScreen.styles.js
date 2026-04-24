// Importa StyleSheet para definir estilos
import { StyleSheet } from 'react-native';

// Exporta objeto de estilos
export const styles = StyleSheet.create({

  // Contenedor principal de la pantalla
  container: {
    flex: 1, // ocupa toda la pantalla
    backgroundColor: '#0F172A', // fondo oscuro
    padding: 20, // margen interno
  },

  // Título principal
  title: {
    marginTop: 10,
    color: '#F8FAFC', 
    textAlign: 'center',
    marginBottom: 20, 
    fontWeight: 'bold', 
  },

  // Card superior
  clockCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    marginBottom: 24,
    elevation: 6,
  },

  // Título dentro de la card
  cardTitle: {
    textAlign: 'center',
    marginBottom: 10,
    color: '#1E293B',
    fontWeight: 'bold',
  },

  // Texto del estado
  statusText: {
    textAlign: 'center',
    color: '#475569',
    marginBottom: 20,
  },

  // Botón principal
    clockButton: {
  borderRadius: 12,
  backgroundColor: '#3B82F6',
  alignSelf: 'center',
  width: '60%',
  },

  // Ajusta altura del botón
  clockButtonContent: {
    paddingVertical: 8,
  },

  // Título del historial
 historyTitle: {
  marginTop: 10,
  marginBottom: 16,
},

  // Contenedor de la lista
  listContent: {
    paddingBottom: 20,
  },

  // Card de cada elemento del historial
historyCard: {
  marginBottom: 12,
  borderRadius: 16,
  backgroundColor: '#F8FAFC',
  elevation: 3,
  paddingVertical: 8, 
},
});