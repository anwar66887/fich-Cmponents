import React, { useState } from 'react';
import { View, Alert } from 'react-native';

import {
  Button,
  Card,
  HelperText,
  Text,
  TextInput,
  ActivityIndicator,
} from 'react-native-paper';

import { styles } from './LoginScreen.styles';
import { registerRequest } from '../services/authService';

export default function CreateUserScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [nifNie, setNifNie] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreateUser = async () => {
    setError('');

    if (!nombre.trim() || !nifNie.trim() || !email.trim() || !password.trim()) {
      setError('Debes completar todos los campos.');
      return;
    }

    try {
      setLoading(true);

      await registerRequest(nombre, email, password, nifNie);

      Alert.alert('Éxito', 'Usuario creado correctamente', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (err) {
      setError(err.message || 'No se pudo crear el usuario.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            Crear Usuario
          </Text>

          <Text variant="bodyMedium" style={styles.subtitle}>
            Alta de nuevo usuario en el sistema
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
            autoCapitalize="characters"
          />

          <TextInput
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            textColor="#1E293B"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email-outline" />}
          />

          <TextInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={secureText}
            style={styles.input}
            textColor="#1E293B"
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
            <ActivityIndicator animating={true} size="large" style={styles.loader} />
          ) : (
            <>
              <Button
                mode="contained"
                onPress={handleCreateUser}
                style={styles.button}
                contentStyle={styles.buttonContent}
                disabled={
                  loading ||
                  !nombre.trim() ||
                  !nifNie.trim() ||
                  !email.trim() ||
                  !password.trim()
                }
              >
                Crear usuario
              </Button>

              <Button
                mode="text"
                onPress={() => navigation.goBack()}
                style={styles.textButton}
                labelStyle={styles.textButtonLabel}
              >
                Volver
              </Button>
            </>
          )}
        </Card.Content>
      </Card>
    </View>
  );
}