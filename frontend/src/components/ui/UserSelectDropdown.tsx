import React from "react";
import { View, TouchableOpacity } from "react-native";
import { AppText } from "./AppText";
import { Ionicons } from "@expo/vector-icons";

type User = {
    id: string;
    name: string;
};

type Props = {
    users: User[];
    onSelect: (user: User) => void;
};

export function UserSelectDropdown({ users, onSelect }: Props) {
    return (
        <View
            className="
        w-full mt-2 bg-background-surface 
        rounded-xl border border-border-default
        shadow-md
      "
        >
            {users.map((user) => (
                <TouchableOpacity
                    key={user.id}
                    onPress={() => onSelect(user)}
                    className="flex-row items-center gap-3 px-4 py-3 active:opacity-70"
                >
                    <Ionicons name="person-circle-outline" size={22} color="#666" />
                    <AppText variant="body">{user.name}</AppText>
                </TouchableOpacity>
            ))}
        </View>
    );
}
