module.exports = {
  expo: {
    name: "ParkAI",
    slug: "parkai",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.svg",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.svg",
      resizeMode: "contain",
      backgroundColor: "#1976D2"
    },
    assetBundlePatterns: [
      "**/*"
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.parkai.app",
      infoPlist: {
        NSLocationWhenInUseUsageDescription: "ParkAI ha bisogno dell'accesso alla posizione per mostrare i parcheggi vicini.",
        NSLocationAlwaysAndWhenInUseUsageDescription: "ParkAI ha bisogno dell'accesso alla posizione per fornire indicazioni di navigazione.",
        NSCameraUsageDescription: "ParkAI può utilizzare la fotocamera per identificare parcheggi disponibili.",
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.svg",
        backgroundColor: "#1976D2"
      },
      package: "com.parkai.app",
      permissions: [
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "CAMERA",
        "RECEIVE_BOOT_COMPLETED",
        "VIBRATE"
      ]
    },
    web: {
      favicon: "./assets/favicon.svg",
      bundler: "metro"
    },
    plugins: [
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission: "ParkAI ha bisogno dell'accesso alla posizione per mostrare i parcheggi vicini e fornire indicazioni di navigazione."
        }
      ],
      [
        "expo-camera",
        {
          cameraPermission: "ParkAI ha bisogno dell'accesso alla fotocamera per identificare parcheggi disponibili."
        }
      ],
      [
        "expo-notifications",
        {
          icon: "./assets/notification-icon.png",
          color: "#2E7D32",
          sounds: ["./assets/notification-sound.wav"]
        }
      ]
    ],
    extra: {
      eas: {
        projectId: "your-project-id-here"
      }
    }
  }
};
