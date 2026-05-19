import React, { useContext, useState } from 'react';
import {
  Alert, Image, KeyboardAvoidingView, Platform,
  Pressable, ScrollView, View,
} from 'react-native';
import { AntDesign, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import { registerRequest } from '../services/authService';
import { AppText } from '../components/ui/AppText';
import { FormInput, ConfirmPasswordInput } from '../components/ui/FormInput';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { Link } from '../components/ui/Link';


function OrDivider() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 24 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
      <AppText variant="caption" tone="muted">o</AppText>
      <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
    </View>
  );
}

function SocialButtons({ googleLabel }: { googleLabel: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
{/* Google — G multicolor real desde assets */}
<View style={{ flex: 1, borderRadius: 14, backgroundColor: '#FFF0E0', overflow: 'hidden' }}>
  <Pressable
    onPress={() => Alert.alert('Google', 'Próximamente')}
    style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
  >
    <View style={{ height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
      <Image
        source={require('../assets/google.png')}
        style={{ width: 24, height: 24 }}
        resizeMode="contain"
      />
      <AppText variant="bodySM" style={{ color: '#92400E', fontWeight: '600' }}>
        {googleLabel}
      </AppText>
    </View>
  </Pressable>
</View>

{/* Facebook — cuadrado gris, círculo azul dentro */}
<Pressable onPress={() => Alert.alert('Facebook', 'Próximamente')} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
  <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: '#EFEFEF', alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#1877F2', alignItems: 'center', justifyContent: 'center' }}>
      <FontAwesome5 name="facebook-f" size={18} color="white" />
    </View>
  </View>
</Pressable>

{/* Apple — cuadrado gris, círculo oscuro dentro */}
<Pressable onPress={() => Alert.alert('Apple', 'Próximamente')} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
  <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: '#EFEFEF', alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#1C2B3A', alignItems: 'center', justifyContent: 'center' }}>
      <FontAwesome5 name="apple" size={18} color="white" />
    </View>
  </View>
</Pressable>
    </View>
  );
}
  function TermsText() {
    return (
      <View style={{ marginTop: 20 }}>
        <AppText variant="caption" tone="muted" style={{ textAlign: 'center', lineHeight: 20 }}>
          {'Al hacer clic en continuar, aceptas nuestros '}
          <AppText variant="caption" style={{ color: '#0F172A', fontWeight: '600' }}>
            Términos de Servicio
          </AppText>
          {' y nuestra '}
          <AppText variant="caption" style={{ color: '#0F172A', fontWeight: '600' }}>
            Política de Privacidad
          </AppText>
        </AppText>
      </View>
    );
  }

export default function RegisterScreen({ navigation }: any) {
  const { login } = useContext(AuthContext);
  const insets = useSafeAreaInsets();
  const [nombre, setNombre]     = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const isValid = nombre.trim().length > 0 && email.trim().length > 0 && password.length >= 6;

  const handleRegister = async () => {
    setError('');
    if (!nombre.trim() || !email.trim() || !password.trim()) { setError('Todos los campos son obligatorios.'); return; }
    if (!email.includes('@')) { setError('El email no es válido.'); return; }
    if (password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres.'); return; }
    try {
      setLoading(true);
      const data = await registerRequest(nombre, email, password, '');
      login(data);
     navigation.replace('Home');
    } catch (err: any) {
      setError(err.message || 'Error al registrarse.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#FFFFFF' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 24, paddingHorizontal: 24, paddingBottom: insets.bottom + 24, maxWidth: 480, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={{ alignItems: 'center', marginBottom: 32 }}>
          <Image source={require('../assets/logo.png')} style={{ width: 220, height: 100 }} resizeMode="contain" />
        </View>

        <AppText variant="titleMD" tone="default" className="font-bold text-center mb-8">
          Crear Nueva Cuenta
        </AppText>

        {/* Inputs — sin iconos como en Figma */}
        <View style={{ gap: 12 }}>
          <FormInput placeholder="Nombre de usuario"    value={nombre}   onChangeText={setNombre}   />
          <FormInput placeholder="Correo electrónico"   value={email}    onChangeText={setEmail}    autoCapitalize="none" keyboardType="email-address" />
          <FormInput placeholder="Contraseña"           value={password} onChangeText={setPassword} isPassword />
          <ConfirmPasswordInput password={password} label="" />
        </View>

        {!!error && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <Ionicons name="alert-circle-outline" size={14} color="#ef4444" />
            <AppText variant="caption" tone="danger">{error}</AppText>
          </View>
        )}

        <View style={{ height: 24 }} />

        <PrimaryButton label={loading ? 'Cargando...' : 'Continuar'} onPress={handleRegister} loading={loading} disabled={!isValid} size="lg" />

        <OrDivider />
        <SocialButtons googleLabel="Regístrate con Google" />
        <TermsText />

        <View style={{ marginTop: 16, alignItems: 'center' }}>
          <Link label="¿Ya tienes cuenta? Inicia sesión" size="sm" tone="muted" onPress={() => navigation.navigate('Login')} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}