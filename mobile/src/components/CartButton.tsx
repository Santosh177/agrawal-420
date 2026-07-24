import { Pressable, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";

/** Header button showing the cart item count; navigates to the cart screen. */
export function CartButton() {
  const router = useRouter();
  const count = useCartStore((s) => s.totalCount());

  return (
    <Pressable
      onPress={() => router.push("/cart")}
      hitSlop={10}
      style={styles.button}
    >
      <Text style={styles.label}>Cart</Text>
      {count > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 4 },
  label: { color: "#fff", fontWeight: "700", fontSize: 15 },
  badge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#f05e02", fontWeight: "800", fontSize: 12 },
});
