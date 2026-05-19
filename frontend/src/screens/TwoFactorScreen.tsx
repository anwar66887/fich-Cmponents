import React, { useEffect, useState } from 'react';
import {
  Image, KeyboardAvoidingView, Platform,
  Pressable, ScrollView, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../components/ui/AppText';
import { PrimaryButton } from '../components/ui/PrimaryButton';

function Logo() {
  return (
    <View style={{ alignItems: 'center', marginBottom: 32 }}>
      <Image source={require('../assets/logo.png')} style={{ width: 220, height: 100 }} resizeMode="contain" />
    </View>
  );
}

function OrDivider() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 16 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
      <AppText variant="caption" tone="muted">o</AppText>
      <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
    </View>
  );
}

// Botón Reenviar con temporizador de 30 segundos
function ResendRow({ onResend }: { onResend: () => void }) {
  const [seconds, setSeconds] = useState(30);
  const [active, setActive]   = useState(true);

  useEffect(() => {
    if (!active || seconds === 0) return;
    const t = setInterval(() => setSeconds(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [active, seconds]);

  const handleResend = () => {
    setSeconds(30);
    setActive(true);
    onResend();
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
      <AppText variant="caption" style={{ color: '#64748B' }}>
        {active && seconds > 0
          ? `No has recibido el código? Reenvía en ${seconds} segundos`
          : 'No has recibido el código?'}
      </AppText>
      {(!active || seconds === 0) && (
        <View style={{ borderRadius: 999, backgroundColor: '#7C3AED', overflow: 'hidden' }}>
          <Pressable
            onPress={handleResend}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
          >
            <View style={{ paddingHorizontal: 16, paddingVertical: 6 }}>
              <AppText variant="caption" style={{ color: 'white', fontWeight: '600' }}>Reenviar</AppText>
            </View>
          </Pressable>
        </View>
      )}
    </View>
  );
}

export default function TwoFactorScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [email, setEmail]     = useState('');
  const [phone, setPhone]     = useState('');
  const [loading, setLoading] = useState(false);

  const isValid = email.trim().length > 0 || phone.length === 9;

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('TwoFactorCode');
    }, 1000);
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

        <AppText variant="titleMD" tone="default" className="font-bold text-center mb-2">
          Verificación en dos pasos 2FA
        </AppText>
        <AppText variant="bodySM" tone="muted" className="text-center mb-8 leading-relaxed">
          Verifica tu cuenta via email o mediante SMS para completar el registro
        </AppText>

        {/* Email input */}
        <View style={{
          height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF', justifyContent: 'center', paddingHorizontal: 14,
        }}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Introduce tu correo electrónico"
            autoCapitalize="none"
            keyboardType="email-address"
            style={{ fontSize: 14, color: '#0F172A', fontFamily: 'Inter' }}
            placeholderTextColor="#CBD5E1"
          />
        </View>

        <OrDivider />

        {/* Phone input con +34 */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF', overflow: 'hidden',
        }}>
          <View style={{ paddingHorizontal: 14, borderRightWidth: 1, borderRightColor: '#E2E8F0', height: '100%', justifyContent: 'center' }}>
            <AppText variant="bodySM" tone="default" className="font-semibold">+34</AppText>
          </View>
          <TextInput
            value={phone}
            onChangeText={t => setPhone(t.replace(/[^0-9]/g, ''))}
            placeholder="Introduce tu número de teléfono"
            keyboardType="phone-pad"
            maxLength={9}
            style={{ flex: 1, paddingHorizontal: 12, fontSize: 14, color: '#0F172A', fontFamily: 'Inter' }}
            placeholderTextColor="#CBD5E1"
          />
        </View>

        {/* Reenviar — funciona con temporizador */}
        <ResendRow onResend={() => {}} />

        <View style={{ height: 28 }} />

        {/* Botón naranja */}
        <PrimaryButton
          label={loading ? 'Enviando...' : 'Enviar Código'}
          onPress={handleSend}
          loading={loading}
          disabled={!isValid}
          size="lg"
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
}