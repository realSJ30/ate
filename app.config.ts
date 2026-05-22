import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Ate',
  slug: 'ate',
  version: '0.1.0',
  orientation: 'portrait',
  scheme: 'ate',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  owner: 'nomadsj',
  icon: './assets/images/icon.png',
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.realsj30.ate',
  },
  android: {
    package: 'com.realsj30.ate',
    edgeToEdgeEnabled: true,
    adaptiveIcon: {
      foregroundImage: './assets/images/icon.png',
      backgroundColor: '#EBF2FB',
    },
  },
  web: {
    output: 'static',
    favicon: './assets/images/icon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/icon.png',
        resizeMode: 'contain',
        backgroundColor: '#EBF2FB',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    router: {},
    eas: {
      projectId: 'efe37e80-e927-41ba-9d5a-a1fb4ebb47af',
    },
  },
};

export default config;
