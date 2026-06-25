import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Gestão Vereadores',
  slug: 'gestao-vereadores-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'gestaovereadores',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#f5f6f8',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.gestao.vereadores',
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#f5f6f8',
    },
    package: 'com.gestao.vereadores',
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/favicon.png',
  },
  plugins: ['expo-router', 'expo-secure-store', 'expo-asset', 'expo-font'],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api',
    useMocks: process.env.EXPO_PUBLIC_USE_MOCKS ?? 'true',
  },
};

export default config;
