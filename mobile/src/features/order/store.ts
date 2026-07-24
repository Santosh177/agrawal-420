import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { DeliveryDetails } from "@/lib/whatsapp";

interface DeliveryState {
  details: DeliveryDetails;
  set: (patch: Partial<DeliveryDetails>) => void;
}

export const EMPTY_DELIVERY: DeliveryDetails = {
  shopName: "",
  contactName: "",
  mobile: "",
  address: "",
  city: "Jaipur",
  pincode: "",
};

/** Delivery details persist so retailers don't re-type on every order. */
export const useDeliveryStore = create<DeliveryState>()(
  persist(
    (set) => ({
      details: EMPTY_DELIVERY,
      set: (patch) => set((s) => ({ details: { ...s.details, ...patch } })),
    }),
    {
      name: "chatpat-delivery",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
