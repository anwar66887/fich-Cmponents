import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components/ui/AppText';

function Logo() {
  return (
    <View style={{ alignItems: 'center', marginBottom: 48 }}>
      <Image source={require('../assets/logo.png')} style={{ width: 200, height: 90 }} resizeMode="contain" />
    </View>
  );
}

export default function TwoFactorSuccessScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', paddingTop: insets.top + 32, paddingHorizontal: 28, paddingBottom: insets.bottom + 24, maxWidth: 480, alignSelf: 'center', width: '100%' }}>
      <Logo />

      {/* Check verde */}
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <Ionicons name="checkmark-circle" size={72} color="#22c55e" />
      </View>

      <AppText variant="titleMD" tone="default" className="font-bold text-center mb-3">
        Muy Bien!
      </AppText>
      <AppText variant="bodySM" tone="muted" className="text-center leading-relaxed mb-10">
        Tu cuenta se ha verificado correctamente, pulsa continuar para acceder a la aplicación:
      </AppText>

      {/* Botón verde Continuar */}
      <View style={{ borderRadius: 12, overflow: 'hidden' }}>
        <Pressable
          onPress={() => navigation.replace('Home')}
          style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        >
          <View style={{ height: 52, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center' }}>
            <AppText variant="button" tone="inverse" className="font-bold">Continuar</AppText>
          </View>
        </Pressable>
      </View>
    </View>
  );
}