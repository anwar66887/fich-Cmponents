import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components/ui/AppText';
import { FormInput } from '../components/ui/FormInput';
import { PrimaryButton } from '../components/ui/PrimaryButton';

function Logo() {
  return (
    <View style={{ alignItems: 'center', marginBottom: 32 }}>
      <Image source={require('../assets/logo.png')} style={{ width: 220, height: 100 }} resizeMode="contain" />
    </View>
  );
}

export default function ForgotPasswordScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [email, setEmail]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isValid = email.trim().length > 0 && email.includes('@');

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Después de mostrar éxito, navega a 2FA
      setTimeout(() => {
        navigation.navigate('TwoFactor');
      }, 1500);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          paddingTop: insets.top + 24,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 24,
          maxWidth: 480,
          alignSelf: 'center',
          width: '100%',
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Logo />

        {!submitted ? (
          <>
            <AppText variant="titleMD" tone="default" className="font-bold text-center mb-2">
              Recuperar contraseña
            </AppText>
            <AppText variant="bodySM" tone="muted" className="text-center mb-8 leading-relaxed">
              Introduce tu correo electrónico para recibir una contraseña temporal
            </AppText>

            <FormInput
              placeholder="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon={<Ionicons name="mail-outline" size={18} color="#94A3B8" />}
            />

            <View style={{ height: 20 }} />

            <PrimaryButton
              label={loading ? 'Enviando...' : 'Enviar contraseña temporal'}
              onPress={handleSubmit}
              loading={loading}
              disabled={!isValid}
              size="lg"
            />
          </>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: '#f0fdf4', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Ionicons name="checkmark-circle" size={56} color="#22c55e" />
            </View>
            <AppText variant="titleMD" tone="default" className="font-bold text-center mb-2">
              Correo enviado
            </AppText>
            <AppText variant="bodySM" tone="muted" className="text-center leading-relaxed">
              Recibirás un código de verificación en tu correo. Redirigiendo...
            </AppText>
          </View>
        )}

        <View style={{ alignItems: 'center', marginTop: 24 }}>
          <Pressable onPress={() => navigation.navigate('Login')}>
            <AppText variant="caption" style={{ color: '#E89851', fontWeight: '500' }}>
              Volver al inicio de sesión
            </AppText>
          </Pressable>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}