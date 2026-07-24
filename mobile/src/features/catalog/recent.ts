import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface RecentState {
  ids: string[];
  visit: (id: string) => void;
}

/** Recently viewed product ids (newest first), for the Home rail. */
export const useRecentStore = create<RecentState>()(
  persist(
    (set) => ({
      ids: [],
      visit: (id) =>
        set((s) => ({ ids: [id, ...s.ids.filter((x) => x !== id)].slice(0, 10) })),
    }),
    {
      name: "chatpat-recent",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
