module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // Preset de Expo modificado para entender NativeWind
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      // Preset oficial de NativeWind v4
      "nativewind/babel",
    ],
    plugins: [
      // Reanimated SIEMPRE debe ser el último plugin de la lista
      "react-native-reanimated/plugin",
    ],
  };
};