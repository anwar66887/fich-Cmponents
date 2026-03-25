/**
 * @file environment.js
 * @description Centralized environment configuration
 * 
 * Environment variables must be prefixed with EXPO_PUBLIC_ to be accessible
 * in Expo projects. Update .env file with actual values.
 */

export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.XX:3000';
export const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME || 'fichYa';
export const APP_VERSION = process.env.EXPO_PUBLIC_APP_VERSION || '1.0.0';
export const DEBUG_MODE = process.env.EXPO_PUBLIC_DEBUG_MODE === 'true';

export default {
  API_URL,
  APP_NAME,
  APP_VERSION,
  DEBUG_MODE,
};
