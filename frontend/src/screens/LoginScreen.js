// Importamos React y dos hooks:
// useContext para acceder al contexto global
// useState para guardar datos que cambian en la pantalla
import { useContext, useState } from 'react';

// Importamos los estilos desde el archivo separado
import { styles } from './LoginScreen.styles';

// Importamos componentes básicos de React Native
// View -> contenedor
// KeyboardAvoidingView evita que el teclado tape los inputs
// Platform permite saber si el ususario está en iOS o Android/web
import { KeyboardAvoidingView, Platform, View } from 'react-native';

// Importamos componentes visuales de React Native Paper
import {
  ActivityIndicator,
  Button,
  Card,
  HelperText,
  Text,
  TextInput,
} from 'react-native-paper';

// Importamos el contexto de autenticación
import { AuthContext } from '../context/AuthContext';

// Importamos la función que hace la petición al backend
import { loginRequest } from '../services/authService';

// Componente principal de la pantalla de login
// navigation llega automáticamente porque esta pantalla está dentro del navigator
export default function LoginScreen({ navigation }) {

  // Extraemos la función login del contexto global
  // Esto permite guardar el usuario cuando el backend responda correctamente
  const { login } = useContext(AuthContext);

  // Guardamos lo que el usuario escribe en el campo email/usuario
  const [identifier, setIdentifier] = useState('');

  // Guardamos la contraseña escrita
  const [password, setPassword] = useState('');

  // Para mostrar / ocultar la contraseña
  // true = oculta
  // false = visible
  const [secureText, setSecureText] = useState(true);

  // Estado que indica si el login se está procesando
  const [loading, setLoading] = useState(false);

  // Estado para guardar mensajes de error
  const [error, setError] = useState('');

  // Función que se ejecuta al pulsar el botón "Iniciar sesión"
  const handleLogin = async () => {

    // Limpia errores anteriores antes de volver a intentar el login
    setError('');

    // Validación básica:
    // si algún campo está vacío o solo tiene espacios -> muestra error
    if (!identifier.trim() || !password.trim()) {
      setError('Debes completar todos los campos.');
      return; // se corta la ejecución aquí
    }

    try {
      // Activa el estado de carga
      setLoading(true);

      // Llama al backend enviando identifier y password
      // Espera la respuesta del servidor
      const data = await loginRequest(identifier, password);

      // Guarda en los datos devueltos por el backend
      login(data);

      // Redirige a la pantalla Home
      // replace sustituye Login por Home para que no se vuelva atrás fácilmente
      navigation.replace('Home');

    } catch (err) {
      // Si algo falla (backend, red, credenciales, etc.),
      // se muestra el mensaje de error
      setError(err.message || 'No se pudo iniciar sesión.');

    } finally {
      // Siempre se ejecuta, haya error o no
      setLoading(false);
    }
  };

  return (
    // Este contenedor evita problemas con el teclado en móvil
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Contenedor principal */}
      <View style={styles.container}>

        {/* Tarjeta visual donde está metido el formulario */}
        <Card style={styles.card}>
          <Card.Content>

            {/* Título principal */}
            <Text variant="headlineMedium" style={styles.title}>
              Sistema de Fichaje Legal
            </Text>

            {/* Subtítulo */}
            <Text variant="bodyMedium" style={styles.subtitle}>
              Accede con tu cuenta de empleado
            </Text>

            {/* Input para email o usuario */}
            <TextInput
              label="Email o usuario"
              value={identifier} // valor actual del input
              onChangeText={setIdentifier} // actualiza el estado al escribir
              mode="outlined"
              autoCapitalize="none" // evita mayúsculas automáticas
              style={styles.input}
              textColor="#1E293B"
              left={<TextInput.Icon icon="account-outline" />} // icono a la izquierda
            />

            {/* Input para contraseña */}
            <TextInput
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={secureText} // true = oculta la contraseña
              style={styles.input}
              textColor="#1E293B"
              left={<TextInput.Icon icon="lock-outline" />} // icono de candado
              right={
                <TextInput.Icon
                  // Si secureText es true, muestra ojo tachado
                  // si es false, muestra ojo normal
                  icon={secureText ? 'eye-off' : 'eye'}

                  // Al pulsar el icono, alterna mostrar/ocultar contraseña
                  onPress={() => setSecureText(!secureText)}
                />
              }
              // Botón de cotraseña olvidada
            />
             <Button
             mode="text"
             onPress={() => navigation.navigate('ForgotPassword')}
             style={styles.textButton}
             labelStyle={styles.textButtonLabel}
             >
              ¿Olvidaste tu contraseña?
            </Button>

            {/* Si existe error, se muestra debajo de los inputs */}
            {!!error && <HelperText type="error" visible={true}>{error}</HelperText>}

            {/* Si loading es true, se muestra spinner.
                Si no, se muestra el botón */}
           {loading ? (
              <ActivityIndicator animating={true} size="large" style={styles.loader} />
            ) : (
              <>
                <Button
                  mode="contained"
                  onPress={handleLogin} // ejecuta la función de login
                  style={styles.button}
                  contentStyle={styles.buttonContent}

                  // El botón se desactiva si:
                  // - está cargando
                  // - identifier está vacío
                  // - password está vacía
                  disabled={loading || !identifier.trim() || !password.trim()}
                >
                  Iniciar sesión
                </Button>

                <Button
                  mode="text"
                  onPress={() => navigation.navigate('Register')}
                  style={styles.textButton}
                  labelStyle={styles.textButtonLabel}
                >
                  ¿No tienes cuenta? Regístrate aquí
                </Button>
              </>
            )}
          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}