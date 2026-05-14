import * as React from "react";
import { TouchableOpacity, View } from "react-native";

type Props = {
  value: boolean;
  onChange: (v: boolean) => void;
};

export default function Toggle({ value, onChange }: Props) {
  return (
    <TouchableOpacity
      onPress={() => onChange(!value)}
      activeOpacity={0.8}
      className={`w-12 h-7 rounded-full flex-row items-center px-1 ${
        value ? "bg-green-500" : "bg-gray-300"
      }`}
    >
      <View
        className={`w-5 h-5 rounded-full bg-white shadow ${
          value ? "ml-auto" : ""
        }`}
      />
    </TouchableOpacity>
  );
}
