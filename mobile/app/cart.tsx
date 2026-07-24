import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { formatRupees } from "@/lib/format";
import { BRAND, TEXT, MUTED, BORDER, SURFACE } from "@/theme";

export default function CartScreen() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Pressable style={styles.shopBtn} onPress={() => router.replace("/")}>
          <Text style={styles.shopText}>Browse products</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => `${i.productId}__${i.weight}`}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.weight}>{item.weight}</Text>
              <Text style={styles.price}>{formatRupees(item.price * item.quantity)}</Text>
              <View style={styles.controls}>
                <Pressable
                  style={styles.stepBtn}
                  onPress={() => updateQuantity(item.productId, item.weight, item.quantity - 1)}
                >
                  <Text style={styles.stepText}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{item.quantity}</Text>
                <Pressable
                  style={styles.stepBtn}
                  onPress={() =>
                    updateQuantity(
                      item.productId,
                      item.weight,
                      item.maxStock
                        ? Math.min(item.maxStock, item.quantity + 1)
                        : item.quantity + 1
                    )
                  }
                >
                  <Text style={styles.stepText}>+</Text>
                </Pressable>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => removeItem(item.productId, item.weight)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.subtotalRow}>
          <Text style={styles.subtotalLabel}>Subtotal</Text>
          <Text style={styles.subtotalValue}>{formatRupees(subtotal)}</Text>
        </View>
        <Pressable style={styles.checkoutBtn} onPress={() => router.push("/checkout")}>
          <Text style={styles.checkoutText}>Proceed to checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 16 },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: TEXT },
  shopBtn: { backgroundColor: BRAND, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  shopText: { color: "#fff", fontWeight: "700" },
  listContent: { padding: 12, gap: 12 },
  row: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  image: { width: 90, height: "100%", minHeight: 120, backgroundColor: SURFACE },
  info: { flex: 1, padding: 12, gap: 2 },
  name: { fontSize: 16, fontWeight: "700", color: TEXT },
  weight: { fontSize: 13, color: MUTED },
  price: { fontSize: 15, fontWeight: "800", color: BRAND, marginTop: 2 },
  controls: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  stepText: { fontSize: 20, fontWeight: "700", color: TEXT },
  qty: { fontSize: 16, fontWeight: "700", color: TEXT, minWidth: 20, textAlign: "center" },
  removeBtn: { marginLeft: "auto" },
  removeText: { color: "#dc2626", fontWeight: "600" },
  footer: { borderTopWidth: 1, borderTopColor: BORDER, padding: 16, gap: 12, backgroundColor: "#fff" },
  subtotalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  subtotalLabel: { fontSize: 16, color: MUTED },
  subtotalValue: { fontSize: 20, fontWeight: "800", color: TEXT },
  checkoutBtn: { backgroundColor: BRAND, paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
