import React from "react";
import { Pressable, View } from "react-native";
import { AppText } from "./AppText";
import { Ionicons } from "@expo/vector-icons";

interface UserSelectButtonProps {
  label?: string;
  onPress: () => void;
}

export function UserSelectButton({
  label = "Seleccionar Trabajador/a",
  onPress,
}: UserSelectButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="
        w-full h-12 px-2 
        flex-row items-center justify-between
        bg-background-surface 
        rounded-xl border border-border-default
        active:opacity-80
      "
    >
      {/* Icono + texto */}
      <View className="flex-row items-center gap-2">
        <Ionicons name="person-circle-outline" size={22} color="#888" />
        <AppText variant="body" tone="muted">
          {label}
        </AppText>
      </View>

      {/* Flecha */}
      <Ionicons name="chevron-down" size={20} color="#888" />
    </Pressable>
  );
}
