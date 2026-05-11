import React from "react";
import { View, Image, Pressable } from "react-native";
import { AppText } from "./AppText";

interface UserDisplayRowProps {
  name: string;
  avatar: string; // URL o require(...)
  onPress?: () => void;
}

export function UserDisplayRow({ name, avatar, onPress }: UserDisplayRowProps) {
  return (
    <Pressable
      onPress={onPress}
      className="
        w-full h-16 px-4 
        flex-row items-center 
        bg-background-surface 
        rounded-xl border border-border-default
        active:opacity-80
      "
    >
      {/* Avatar */}
      <Image
        source={{ uri: avatar }}
        className="w-12 h-12 rounded-full mr-4"
      />

      {/* Nombre */}
      <AppText variant="titleSM" tone="default">
        {name}
      </AppText>
    </Pressable>
  );
}
