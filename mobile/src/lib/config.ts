import Constants from "expo-constants";

interface AppExtra {
  apiBaseUrl: string;
  whatsappNumber: string;
}

const extra = (Constants.expoConfig?.extra ?? {}) as Partial<AppExtra>;

/** Base URL of the gsnack.shop REST API this build points at. */
export const API_BASE_URL = extra.apiBaseUrl ?? "https://staging.gsnack.shop";

/** Business WhatsApp number (digits, country code first) orders are sent to. */
export const BUSINESS_WHATSAPP_NUMBER = extra.whatsappNumber ?? "919024049231";
