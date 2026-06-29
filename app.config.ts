import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'CâmaraGest',
  slug: 'camaragest-vereadores',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'camaragest',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.gestao.vereadores',
    buildNumber: '1',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    package: 'com.gestao.vereadores',
    versionCode: 1,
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
    eas: {
      projectId: 'c81d5e96-1ed3-4b10-8db6-2037e7960412',
    },
  },
  owner: process.env.EXPO_OWNER,
};

export default config;
