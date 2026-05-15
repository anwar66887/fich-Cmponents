import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
    type?: "entrada" | "salida" | "disabled";
    hour: string;
    date: string;
    onPress?: () => void;
};

export default function FicharButton({
    type = "entrada",
    hour,
    date,
    onPress,
}: Props) {
    const variants = {
        entrada: {
            bg: "bg-green-600",
            dot: "#bbf7d0",
            label: "Fichar entrada",
            status: "Entrada registrada",
        },
        salida: {
            bg: "bg-red-600",
            dot: "#fecaca",
            label: "Fichar salida",
            status: "Salida registrada",
        },
        disabled: {
            bg: "bg-gray-400",
            dot: "#e5e7eb",
            label: "No disponible",
            status: "Función deshabilitada",
        },
    };

    const v = variants[type];

    return (
        <View className="items-center">
            <TouchableOpacity
                disabled={type === "disabled"}
                onPress={onPress}
                className={`${v.bg} w-48 h-48 rounded-full items-center justify-center shadow-xl shadow-black/30`}
            >
                <Text className="text-white text-4xl font-bold">{hour}</Text>
                <Text className="text-white text-sm mt-1">{v.label}</Text>
            </TouchableOpacity>

            <View className="flex-row items-center mt-3">
                <Ionicons name="ellipse" size={10} color={v.dot} />
                <Text className="text-gray-700 ml-2">{v.status}</Text>
            </View>

            <Text className="text-gray-500 text-xs mt-1">{date}</Text>
        </View>
    );
}
