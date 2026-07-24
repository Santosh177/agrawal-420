import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { listProducts } from "@/api/products";
import type { ProductDTO } from "@/types/products";
import { formatRupees } from "@/lib/format";
import { CartButton } from "@/components/CartButton";
import { BRAND, TEXT, MUTED, BORDER, SURFACE } from "@/theme";

export default function ProductListScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await listProducts();
      setProducts(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load products");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, [load]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerRight: () => <CartButton /> }} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={BRAND} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryBtn} onPress={load}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(p) => p.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={BRAND} />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.muted}>No products available yet.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}`)}
            >
              <Image source={{ uri: item.imageUrl }} style={styles.image} />
              <View style={styles.cardBody}>
                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.price}>{formatRupees(item.price)}</Text>
                {item.stock <= 0 ? (
                  <Text style={styles.outOfStock}>Out of stock</Text>
                ) : null}
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 12 },
  listContent: { padding: 12, gap: 12 },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    overflow: "hidden",
  },
  image: { width: 96, height: 96, backgroundColor: SURFACE },
  cardBody: { flex: 1, padding: 12, justifyContent: "center", gap: 2 },
  name: { fontSize: 16, fontWeight: "700", color: TEXT },
  category: { fontSize: 13, color: MUTED },
  price: { fontSize: 16, fontWeight: "800", color: BRAND, marginTop: 2 },
  outOfStock: { fontSize: 12, color: "#dc2626", fontWeight: "600", marginTop: 2 },
  muted: { color: MUTED },
  errorText: { color: "#dc2626", textAlign: "center" },
  retryBtn: {
    backgroundColor: BRAND,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: { color: "#fff", fontWeight: "700" },
});
