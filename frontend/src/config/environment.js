/**
 * @file environment.js
 * @description Centralized environment configuration
 */

import { Platform } from 'react-native';

const envApiUrl = process.env.EXPO_PUBLIC_API_URL;

export const API_URL =
  Platform.OS === 'android'
    ? envApiUrl || 'http://10.0.2.2:3000'
    : envApiUrl || 'http://localhost:3000';

export const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME || 'fichYa';
export const APP_VERSION = process.env.EXPO_PUBLIC_APP_VERSION || '1.0.0';
export const DEBUG_MODE = process.env.EXPO_PUBLIC_DEBUG_MODE === 'true';

export default {
  API_URL,
  APP_NAME,
  APP_VERSION,
  DEBUG_MODE,
};
