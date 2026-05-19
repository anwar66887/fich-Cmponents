import React, { useRef, useState } from 'react';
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
      <Image source={require('../assets/logo.png')} style={{ width: 200, height: 90 }} resizeMode="contain" />
    </View>
  );
}

// 5 digit input — igual al Figma con números grandes
function FiveDigitInput({ onComplete }: { onComplete: (code: string) => void }) {
  const [values, setValues] = useState(['', '', '', '', '']);
  const refs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newValues = [...values];
    newValues[index] = digit;
    setValues(newValues);
    if (digit && index < 4) refs.current[index + 1]?.focus();
    if (newValues.every(v => v !== '')) onComplete(newValues.join(''));
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !values[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', marginVertical: 32 }}>
      {values.map((val, i) => (
        <View key={i} style={{
          flex: 1, height: 70, borderRadius: 10,
          borderWidth: 1, borderColor: val ? '#E89851' : '#E2E8F0',
          backgroundColor: '#FFFFFF',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <TextInput
            ref={r => { refs.current[i] = r; }}
            value={val}
            onChangeText={t => handleChange(t, i)}
            onKeyPress={e => handleKeyPress(e, i)}
            keyboardType="number-pad"
            maxLength={1}
            style={{
              width: '100%', height: '100%',
              textAlign: 'center',
              fontSize: 32, fontWeight: 'bold',
              color: '#94A3B8',
              fontFamily: 'Inter',
            }}
          />
        </View>
      ))}
    </View>
  );
}

export default function TwoFactorCodeScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [code, setCode]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('TwoFactorSuccess');
    }, 1000);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#FFFFFF' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 32, paddingHorizontal: 28, paddingBottom: insets.bottom + 24, maxWidth: 480, alignSelf: 'center', width: '100%' }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Logo />

        <AppText variant="titleMD" tone="default" className="font-bold text-center mb-2">
          Verificación
        </AppText>
        <AppText variant="bodySM" tone="muted" className="text-center leading-relaxed">
          Introduce el código de 5 dígitos que hemos enviado a tu dirección de correo electrónico o mediante SMS
        </AppText>

        <FiveDigitInput onComplete={setCode} />

        {/* PrimaryButton — existente */}
        <PrimaryButton
          label={loading ? 'Verificando...' : 'Enviar'}
          onPress={handleSubmit}
          loading={loading}
          disabled={code.length !== 5}
          size="lg"
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
}