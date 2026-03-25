// Importamos StyleSheet para definir estilos en React Native
import { StyleSheet } from 'react-native';

// Creamos y exportamos el objeto de estilos
export const styles = StyleSheet.create({

  // Contenedor externo que ocupa toda la pantalla
  keyboardContainer: {
    flex: 1,
  },

  // Contenedor principal de la pantalla
  container: {
    flex: 1, // ocupa toda la pantalla

    justifyContent: 'center', 

    alignItems: 'center', 

    padding: 24,

    backgroundColor: '#0F172A', 
  },

  // Tarjeta donde está el formulario
  card: {
    width: '100%', // ocupa todo el ancho disponible
    maxWidth: 520, // pero no crece demasiado en pantallas grandes

    borderRadius: 24, // bordes redondeados

    paddingVertical: 24, 
    paddingHorizontal: 16, 

    backgroundColor: '#F8FAFC', 

    elevation: 8, // sombra en Android
  },

  // Título principal
  title: {
    textAlign: 'center', 
    marginBottom: 12, 
    fontWeight: 'bold', 
    color: '#1E293B', 
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 28, 
    color: '#475569',
  },

  input: {
    marginBottom: 16, // separación entre inputs
    backgroundColor: '#FFFFFF', 
  },

  // Spinner cuando loading es true
  loader: {
    marginTop: 20,
  },

  // Botón de login
  button: {
    marginTop: 20, 
    borderRadius: 12, // bordes redondeados
    backgroundColor: '#3B82F6', 
  },

  // Estilo interno del botón 
  buttonContent: {
    paddingVertical: 8, 
  },

  // Botón de texto para "Olvidaste tu contraseña"
  textButton: {
    alignSelf: 'flex-end',
    marginTop: 8,
    marginBottom: 16,
  },

  // Etiqueta del botón de texto
  textButtonLabel: {
    color: '#3B82F6',
    fontSize: 14,
  },
});