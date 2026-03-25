// Importamos StyleSheet, para crear estilos en React Native
import { StyleSheet } from 'react-native';

// Exportamos un objeto styles con todos los estilos
export const styles = StyleSheet.create({

  // Contenedor principal que envuelve toda la pantalla
  keyboardContainer: {
    flex: 1,
  },

  // Contenedor general de la pantalla con fondo oscuro
  container: {
    flex: 1,
    justifyContent: 'center', // centrado verticalmente 
    alignItems: 'center', // centrado horizontalmente
    padding: 24,
    backgroundColor: '#0F172A', 
  },

  // Tarjeta del formulario
  card: {
    width: '100%', 
    maxWidth: 520, 
    borderRadius: 24, 
    paddingVertical: 24,
    paddingHorizontal: 16, 
    backgroundColor: '#F8FAFC', 
    elevation: 8, // efecto de elevación en Android
  },

  // Título principal 
  title: {
    textAlign: 'center', 
    marginBottom: 12, 
    fontWeight: 'bold', 
    color: '#1E293B', 
  },

  // Subtítulo 
  subtitle: {
    textAlign: 'center', 
    marginBottom: 28, 
    color: '#475569', 
  },

  // Estilo de los inputs
  input: {
    marginBottom: 16, 
    backgroundColor: '#FFFFFF', 
  },

  // Botón principal
  button: {
    marginTop: 8,
    borderRadius: 12,
    backgroundColor: '#3B82F6', 
  },

  // Estilo interno del botón
  buttonContent: {
    paddingVertical: 8, 
  },

  // Botón de texto 
  textButton: {
    marginTop: 20, 
  },

  // Estilo del texto dentro del botón de texto
  textButtonLabel: {
    color: '#3B82F6', 
  },

  // Mensaje de éxito 
  successMessage: {
    textAlign: 'center', 
    color: '#475569', 
    lineHeight: 24, 
    marginTop: 8, 
  },
});