import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";

type Tab = {
    key: string;
    label: string;
};

type Props = {
    tabs: Tab[];
    active: string;
    onChange: (key: string) => void;
};

export default function TopTabs({ tabs, active, onChange }: Props) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="w-full mb-4"
        >
            <View className="flex-row gap-3 px-2">
                {tabs.map((tab) => {
                    const isActive = tab.key === active;

                    return (
                        <TouchableOpacity
                            key={tab.key}
                            onPress={() => onChange(tab.key)}
                            className={`px-4 py-2 rounded-full ${isActive ? "bg-1st-500" : "bg-gray-200"
                                }`}
                        >
                            <Text
                                className={`font-semibold ${isActive ? "text-white" : "text-gray-700"
                                    }`}
                            >
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </ScrollView>
    );
}
