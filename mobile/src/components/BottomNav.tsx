import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useToast } from "@/components/ui/Toast";
import { colors, fonts } from "@/theme";

export type NavTab = "home" | "categories" | "search" | "orders" | "account";

const TABS: {
  key: NavTab;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: "home", label: "Home", icon: "home" },
  { key: "categories", label: "Categories", icon: "grid" },
  { key: "search", label: "Search", icon: "search" },
  { key: "orders", label: "Orders", icon: "receipt" },
  { key: "account", label: "Account", icon: "person" },
];

/** Bottom navigation — shown on Home, Category and Listing (design rule). */
export function BottomNav({ active }: { active: NavTab }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();

  const go = (tab: NavTab) => {
    if (tab === active) return;
    switch (tab) {
      case "home":
        router.push("/");
        break;
      case "categories":
        router.push("/");
        toast.show("Browse categories on Home", "info");
        break;
      case "search":
        router.push("/search");
        break;
      default:
        toast.show("Coming soon", "info");
    }
  };

  return (
    <View style={[styles.wrap, { paddingBottom: insets.bottom || 8 }]}>
      {TABS.map((t) => {
        const on = t.key === active;
        return (
          <Pressable key={t.key} style={styles.tab} onPress={() => go(t.key)} hitSlop={6}>
            <Ionicons
              name={on ? t.icon : (`${t.icon}-outline` as keyof typeof Ionicons.glyphMap)}
              size={22}
              color={on ? colors.brand : colors.textFaint}
            />
            <Text style={[styles.label, { color: on ? colors.brand : colors.textFaint }]}>
              {t.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  label: { fontFamily: fonts.medium, fontSize: 10 },
});
