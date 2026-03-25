// Importamos React y el hook useState
import { useState } from 'react';

// Importamos componentes básicos de React Native
import { KeyboardAvoidingView, Platform, View } from 'react-native';

// Importamos componentes visuales de React Native Paper
import { ActivityIndicator, Button, Card, Text, TextInput } from 'react-native-paper';

// Importa los estilos desde el archivo externo
import { styles } from './ForgotPasswordScreen.styles';

// Componente principal de la pantalla
// Recibe "navigation" como prop
export default function ForgotPasswordScreen({ navigation }) {

  // Estado para guardar el email que escribe el usuario
  const [email, setEmail] = useState('');

  // Estado para saber si se está "cargando" 
  const [loading, setLoading] = useState(false);

  // Estado para saber si el formulario ya se envió
  const [submitted, setSubmitted] = useState(false);

  // Función que se ejecuta al pulsar el botón
  const handleSubmit = async () => {

    // Activa el estado de carga (loading = true)
    setLoading(true);

    // Se simula una llamada al servidor
    setTimeout(() => {

      // Desactivamos el loading
      setLoading(false);

      // Cambia a "submitted" → hará que cambie la UI
      setSubmitted(true);

    }, 1500); // esperamos 1.5 segundos
  };

  // Renderizado del componente
  return (

    // Evita que el teclado tape los inputs
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      {/* Contenedor principal */}
      <View style={styles.container}>

        {/* Tarjeta con todo el contenido */}
        <Card style={styles.card}>

          <Card.Content>

            {/* Título principal */}
            <Text variant="headlineMedium" style={styles.title}>
              Recuperar contraseña
            </Text>

            {/* Renderizado condicional:
                Si NO se ha enviado (submitted = false), muestra el formulario
                Si se ha enviado (submitted = true), muestra mensaje de éxito
            */}
            {!submitted ? (

              <>
                {/* Subtítulo explicativo */}
                <Text variant="bodyMedium" style={styles.subtitle}>
                  Introduce tu correo electrónico para recibir una contraseña temporal
                </Text>

                {/* Input de email */}
                <TextInput
                  label="Correo electrónico" // texto del input
                  value={email} // valor actual del input
                  onChangeText={setEmail} // actualiza el estado al escribir
                  mode="outlined" // estilo del input
                  keyboardType="email-address" // teclado tipo email
                  autoCapitalize="none" // evita mayúsculas automáticas
                  style={styles.input}
                  textColor="#1E293B" // color del texto
                  left={<TextInput.Icon icon="email-outline" />} // icono a la izquierda
                />

                {/* Botón principal */}
                <Button
                  mode="contained"
                  onPress={handleSubmit} // ejecuta la función
                  style={styles.button}
                  contentStyle={styles.buttonContent}

                  // Deshabilita el botón si:
                  // - está cargando
                  // - el email está vacío
                  disabled={loading || !email.trim()}
                >

                  {/* Si está cargando se muestra spinner
                      Si no se muestra texto */}
                  {loading ? (
                    <ActivityIndicator animating={true} color="#FFFFFF" />
                  ) : (
                    'Enviar contraseña temporal'
                  )}
                </Button>
              </>

            ) : (

              // Mensaje que aparece tras enviar el formulario
              <Text variant="bodyLarge" style={styles.successMessage}>
                Si el correo existe en nuestro sistema, recibirás una nueva contraseña temporal en los próximos minutos.
              </Text>

            )}

            {/* Botón para volver al login */}
            <Button
              mode="text"
              onPress={() => navigation.navigate('Login')} // navega a Login
              style={styles.textButton}
              labelStyle={styles.textButtonLabel} // estilo del texto
            >
              Volver al inicio de sesión
            </Button>

          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}