import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { CountBadge } from "@/components/ui/Badge";
import { colors, radius } from "@/theme";

export function CartIcon({
  color = colors.brandInk,
  bg = colors.surface,
}: {
  color?: string;
  bg?: string;
}) {
  const router = useRouter();
  const count = useCartStore((s) => s.totalCount());
  return (
    <Pressable
      onPress={() => router.push("/cart")}
      hitSlop={8}
      style={({ pressed }) => [styles.btn, { backgroundColor: bg, opacity: pressed ? 0.7 : 1 }]}
    >
      <Ionicons name="cart-outline" size={22} color={color} />
      <View style={styles.badge}>
        <CountBadge count={count} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: { position: "absolute", top: 8, right: 8 },
});
