import React from "react";
import { Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { AppText } from "./AppText";

interface SaveButtonProps {
  label?: string;
  onPress: () => void;
  disabled?: boolean;
}

export function SaveButton({ label = "Guardar", onPress, disabled = false }: SaveButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`
        h-10 w-[327px] rounded-lg px-4 gap-2
        flex-row items-center justify-center
        ${disabled ? "opacity-50 bg-gray-400" : "bg-black"}
        active:opacity-80
      `}
    >
      <View>
        <Feather name="save" size={18} color="white" />
      </View>

      <AppText variant="button" tone="inverse">
        {label}
      </AppText>
    </Pressable>
  );
}
