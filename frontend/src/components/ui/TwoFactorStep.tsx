import React from "react";
import { View, Text } from "react-native";
import { PrimaryButton } from "./PrimaryButton";
import FiveDigitCodeInput from "./FiveDigitCodeInput";
import ResendTimer from "./ResendTimer";



type Props = {
  code: string;
  onChangeCode: (v: string) => void;
  onSubmit: () => void;
};

export default function TwoFactorStep({ code, onChangeCode, onSubmit }: Props) {
  return (
    <View className="items-center px-6 mt-10">

      {/* Título */}
      <Text className="text-2xl font-bold text-gray-900 mb-2">Verificación</Text>

      {/* Texto */}
      <Text className="text-gray-600 text-center mb-6">
        Introduce el código de 5 dígitos que hemos enviado a tu correo o SMS.
      </Text>

      {/* OTP */}
      <FiveDigitCodeInput value={code} onChange={onChangeCode} />

      {/* Temporizador */}
      <ResendTimer seconds={30} onResend={() => { }} />

      {/* Botón */}
      <View className="mt-8 w-full">
        <PrimaryButton
          label="Enviar"
          onPress={onSubmit}
          disabled={code.length !== 5}
        />
      </View>
    </View>
  );
}
