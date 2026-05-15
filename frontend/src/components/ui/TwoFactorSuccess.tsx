import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
    onContinue: () => void;
};

export default function TwoFactorSuccess({ onContinue }: Props) {
    return (
        <View className="items-center px-6 mt-10">

            {/* Icono check */}
            <Ionicons name="checkmark-circle" size={90} color="#22c55e" />

            {/* Título */}
            <Text className="text-2xl font-bold text-gray-900 mt-4">
                Muy Bien!
            </Text>

            {/* Texto */}
            <Text className="text-gray-600 text-center mt-2 mb-6">
                Tu cuenta se ha verificado correctamente, pulsa continuar para acceder a la aplicación:
            </Text>

            {/* Botón verde */}
            <TouchableOpacity
                onPress={onContinue}
                className="bg-green-600 py-4 rounded-xl w-full items-center"
            >
                <Text className="text-white font-semibold text-lg">Continuar</Text>
            </TouchableOpacity>
        </View>
    );
}
