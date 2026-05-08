const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Le decimos a Metro dónde está nuestro archivo CSS principal
module.exports = withNativeWind(config, { input: "./global.css" });