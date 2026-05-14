import React, { useRef } from "react";
import { View, TextInput } from "react-native";

type Props = {
    value: string;
    onChange: (v: string) => void;
};

export default function FiveDigitCodeInput({ value, onChange }: Props) {
    const refs = [
        useRef<TextInput>(null),
        useRef<TextInput>(null),
        useRef<TextInput>(null),
        useRef<TextInput>(null),
        useRef<TextInput>(null),
    ];

    const handleChange = (text: string, index: number) => {
        const newValue = value.split("");
        newValue[index] = text.slice(-1);
        const joined = newValue.join("");
        onChange(joined);

        if (text && index < 4) {
            refs[index + 1].current?.focus();
        }
    };

    return (
        <View className="flex-row justify-center gap-3 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
                <TextInput
                    key={i}
                    ref={refs[i]}
                    value={value[i] || ""}
                    onChangeText={(t) => handleChange(t, i)}
                    keyboardType="number-pad"
                    maxLength={1}
                    className="
            w-12 h-14 
            text-center text-2xl font-bold 
            bg-white 
            border border-gray-300 
            rounded-xl 
            text-gray-900
          "
                />
            ))}
        </View>
    );
}
