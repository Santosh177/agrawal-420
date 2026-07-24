import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { getProduct } from "@/api/products";
import type { ProductDTO } from "@/types/products";
import { useCartStore } from "@/features/cart/store";
import { formatRupees } from "@/lib/format";
import { CartButton } from "@/components/CartButton";
import { BRAND, TEXT, MUTED, BORDER, SURFACE } from "@/theme";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [product, setProduct] = useState<ProductDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [weight, setWeight] = useState<string>("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setError(null);
        const p = await getProduct(String(id));
        if (!active) return;
        setProduct(p);
        setWeight(p.weightOptions[0] ?? "Standard");
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : "Failed to load product");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={BRAND} />
      </View>
    );
  }
  if (error || !product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error ?? "Product not found"}</Text>
      </View>
    );
  }

  const outOfStock = product.stock <= 0;

  const onAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      imageUrl: product.imageUrl,
      weight,
      price: product.price,
      quantity: qty,
      maxStock: product.stock,
    });
    router.push("/cart");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: product.name, headerRight: () => <CartButton /> }} />

      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.price}>{formatRupees(product.price)}</Text>
      <Text style={styles.description}>{product.description}</Text>

      {product.weightOptions.length > 0 ? (
        <>
          <Text style={styles.label}>Weight</Text>
          <View style={styles.chips}>
            {product.weightOptions.map((w) => {
              const selected = w === weight;
              return (
                <Pressable
                  key={w}
                  onPress={() => setWeight(w)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{w}</Text>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : null}

      <Text style={styles.label}>Quantity</Text>
      <View style={styles.stepper}>
        <Pressable style={styles.stepBtn} onPress={() => setQty((q) => Math.max(1, q - 1))}>
          <Text style={styles.stepText}>−</Text>
        </Pressable>
        <Text style={styles.qty}>{qty}</Text>
        <Pressable
          style={styles.stepBtn}
          onPress={() => setQty((q) => (product.stock ? Math.min(product.stock, q + 1) : q + 1))}
        >
          <Text style={styles.stepText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        style={[styles.addBtn, outOfStock && styles.addBtnDisabled]}
        onPress={onAdd}
        disabled={outOfStock}
      >
        <Text style={styles.addText}>
          {outOfStock ? "Out of stock" : `Add to cart · ${formatRupees(product.price * qty)}`}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 8, paddingBottom: 40 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
  image: { width: "100%", height: 260, borderRadius: 12, backgroundColor: SURFACE },
  name: { fontSize: 22, fontWeight: "800", color: TEXT, marginTop: 8 },
  category: { fontSize: 14, color: MUTED },
  price: { fontSize: 20, fontWeight: "800", color: BRAND, marginTop: 4 },
  description: { fontSize: 15, color: TEXT, lineHeight: 22, marginTop: 8 },
  label: { fontSize: 14, fontWeight: "700", color: TEXT, marginTop: 16 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  chipSelected: { backgroundColor: BRAND, borderColor: BRAND },
  chipText: { color: TEXT, fontWeight: "600" },
  chipTextSelected: { color: "#fff" },
  stepper: { flexDirection: "row", alignItems: "center", gap: 20, marginTop: 8 },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  stepText: { fontSize: 22, fontWeight: "700", color: TEXT },
  qty: { fontSize: 18, fontWeight: "700", color: TEXT, minWidth: 24, textAlign: "center" },
  addBtn: {
    backgroundColor: BRAND,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24,
  },
  addBtnDisabled: { backgroundColor: "#d1d5db" },
  addText: { color: "#fff", fontSize: 16, fontWeight: "800" },
  errorText: { color: "#dc2626", textAlign: "center" },
});
