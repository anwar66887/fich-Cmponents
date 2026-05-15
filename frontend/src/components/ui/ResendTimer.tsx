import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

type Props = {
    seconds?: number;
    onResend: () => void;
};

export default function ResendTimer({ seconds = 30, onResend }: Props) {
    const [time, setTime] = useState(seconds);

    useEffect(() => {
        if (time === 0) return;
        const interval = setInterval(() => setTime((t) => t - 1), 1000);
        return () => clearInterval(interval);
    }, [time]);

    return (
        <View className="flex-row items-center justify-center mt-4">
            <Text className="text-gray-600">No has recibido el código? </Text>

            {time === 0 ? (
                <TouchableOpacity
                    onPress={() => {
                        setTime(seconds);
                        onResend();
                    }}
                    className="bg-blue-600 px-4 py-1.5 rounded-full"
                >
                    <Text className="text-white font-semibold">Reenviar</Text>
                </TouchableOpacity>
            ) : (
                <Text className="text-gray-600">
                    Reenvía en {time} segundos
                </Text>
            )}
        </View>
    );
}
