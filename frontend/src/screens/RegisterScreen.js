import React, { useState, useContext } from 'react';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  HelperText,
  ActivityIndicator,
} from 'react-native-paper';

import { styles } from './RegisterScreen.styles';
import { AuthContext } from '../context/AuthContext';
import { registerRequest } from '../services/authService';

export default function RegisterScreen({ navigation }) {
  const { login } = useContext(AuthContext);

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [nifNie, setNifNie] = useState('');

  const handleRegister = async () => {
    setError('');

    // Validación básica
    if (!nombre.trim() || !email.trim() || !password.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (!email.includes('@')) {
      setError('El email no es válido.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      setLoading(true);

      const data = await registerRequest(nombre, email, password, nifNie);

      // Autologin
      login(data);

      navigation.replace('Home');
    } catch (err) {
      setError(err.message || 'Error al registrarse.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineMedium" style={styles.title}>
              Crear Cuenta
            </Text>

            <Text variant="bodyMedium" style={styles.subtitle}>
              Regístrate para comenzar
            </Text>

            <TextInput
              label="Nombre completo"
              value={nombre}
              onChangeText={setNombre}
              mode="outlined"
              style={styles.input}
              textColor="#1E293B"
              left={<TextInput.Icon icon="account-outline" />}
            />
            <TextInput
              label="NIF / NIE"
              value={nifNie}
              onChangeText={setNifNie}
              mode="outlined"
              style={styles.input}
              textColor="#1E293B"
            />
            <TextInput
              label="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              autoCapitalize="none"
              style={styles.input}
              textColor="#1E293B"
              left={<TextInput.Icon icon="email-outline"/>}
            />
            
            <TextInput
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={secureText}
              style={styles.input}
              left={<TextInput.Icon icon="lock-outline" />}
              right={
                <TextInput.Icon
                  icon={secureText ? 'eye-off' : 'eye'}
                  onPress={() => setSecureText(!secureText)}
                />
              }
            />

            {!!error && (
              <HelperText type="error" visible={true}>
                {error}
              </HelperText>
            )}

            {loading ? (
              <ActivityIndicator style={styles.loader} />
            ) : (
              <Button
                mode="contained"
                onPress={handleRegister}
                style={styles.button}
                contentStyle={styles.buttonContent}
              >
                Registrarse
              </Button>
            )}

            <Button
              mode="text"
              onPress={() => navigation.goBack()}
              labelStyle={{ color: '#3B82F6' }}
            >
              Volver al login
            </Button>
          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}