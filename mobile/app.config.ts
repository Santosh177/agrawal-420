import type { ExpoConfig } from "expo/config";

// API_BASE_URL is injected per EAS build profile (see eas.json). Defaults to
// staging so local `expo start` / Expo Go never touches production data.
const apiBaseUrl = process.env.API_BASE_URL ?? "https://staging.gsnack.shop";
const whatsappNumber = process.env.BUSINESS_WHATSAPP_NUMBER ?? "919024049231";

const config: ExpoConfig = {
  name: "Gsnack",
  slug: "gsnack-mobile",
  owner: "santosh1771",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  scheme: "gsnack",
  userInterfaceStyle: "light",
  android: {
    package: "shop.gsnack.app",
    adaptiveIcon: {
      backgroundColor: "#f05e02",
      foregroundImage: "./assets/android-icon-foreground.png",
      backgroundImage: "./assets/android-icon-background.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    bundler: "metro",
    output: "single",
  },
  plugins: ["expo-router", "expo-status-bar"],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    apiBaseUrl,
    whatsappNumber,
    eas: {
      projectId: "9217734a-ca00-4de7-b784-67e118f9a861",
    },
  },
};

export default config;
