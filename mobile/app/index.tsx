import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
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
import { openWhatsApp } from "@/lib/whatsapp";
import { CartButton } from "@/components/CartButton";
import { BRAND, TEXT, MUTED, BORDER, SURFACE } from "@/theme";

const HERO_IMAGE =
  "https://res.cloudinary.com/dvqdayvz1/image/upload/v1780837747/HeroBanner1_qnfpkp.jpg";

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setProducts(await listProducts());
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

  const featured = products.filter((p) => p.isFeatured).slice(0, 4);
  const categories = Array.from(new Set(products.map((p) => p.category))).sort();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={BRAND} />
      }
    >
      <Stack.Screen options={{ headerRight: () => <CartButton /> }} />

      {/* Hero */}
      <View style={styles.hero}>
        <Image source={{ uri: HERO_IMAGE }} style={styles.heroImage} />
        <View style={styles.heroOverlay} />
        <View style={styles.heroInner}>
          <Text style={styles.heroTag}>Freshly made · Crunchy · Authentic</Text>
          <Text style={styles.heroTitle}>Namkeen 420</Text>
          <Text style={styles.heroSubtitle}>
            Traditional Indian namkeen and snacks, made fresh and delivered to your door.
          </Text>
          <View style={styles.heroButtons}>
            <Pressable style={styles.btnLight} onPress={() => router.push("/products")}>
              <Text style={styles.btnLightText}>Browse products</Text>
            </Pressable>
            <Pressable
              style={styles.btnOutline}
              onPress={() => openWhatsApp("Hello Namkeen 420, I would like to place an order.")}
            >
              <Text style={styles.btnOutlineText}>Order on WhatsApp</Text>
            </Pressable>
          </View>
        </View>
      </View>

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
        <>
          {/* Categories */}
          {categories.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Categories</Text>
              <View style={styles.chips}>
                {categories.map((c) => (
                  <Pressable key={c} style={styles.chip} onPress={() => router.push("/products")}>
                    <Text style={styles.chipText}>{c}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}

          {/* Featured */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured products</Text>
              <Pressable onPress={() => router.push("/products")}>
                <Text style={styles.viewAll}>View all →</Text>
              </Pressable>
            </View>

            {featured.length === 0 ? (
              <Text style={styles.muted}>No featured products yet.</Text>
            ) : (
              <View style={styles.grid}>
                {featured.map((p) => (
                  <Pressable
                    key={p.id}
                    style={styles.gridCard}
                    onPress={() => router.push(`/product/${p.id}`)}
                  >
                    <Image source={{ uri: p.imageUrl }} style={styles.gridImage} />
                    <View style={styles.gridBody}>
                      <Text style={styles.gridName} numberOfLines={1}>
                        {p.name}
                      </Text>
                      <Text style={styles.gridPrice}>{formatRupees(p.price)}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* CTA */}
          <View style={styles.section}>
            <View style={styles.cta}>
              <Text style={styles.ctaTitle}>Ready to snack?</Text>
              <Text style={styles.ctaText}>
                Add your favourites to the cart and send your order on WhatsApp. We confirm
                availability and share a payment link.
              </Text>
              <Pressable style={styles.ctaBtn} onPress={() => router.push("/products")}>
                <Text style={styles.ctaBtnText}>Start your order</Text>
              </Pressable>
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 32 },
  center: { alignItems: "center", justifyContent: "center", padding: 40, gap: 12 },

  hero: { position: "relative", minHeight: 300, justifyContent: "center" },
  heroImage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(180,60,10,0.72)",
  },
  heroInner: { padding: 24, gap: 10 },
  heroTag: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
    backgroundColor: "rgba(255,255,255,0.22)",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: "hidden",
  },
  heroTitle: { color: "#fff", fontSize: 40, fontWeight: "900" },
  heroSubtitle: { color: "rgba(255,255,255,0.92)", fontSize: 16, lineHeight: 22, maxWidth: 420 },
  heroButtons: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 8 },
  btnLight: { backgroundColor: "#fff", paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10 },
  btnLightText: { color: BRAND, fontWeight: "800" },
  btnOutline: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnOutlineText: { color: "#fff", fontWeight: "700" },

  section: { paddingHorizontal: 16, paddingTop: 24 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: TEXT },
  viewAll: { color: BRAND, fontWeight: "700" },
  muted: { color: MUTED, marginTop: 10 },

  chips: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  chipText: { color: TEXT, fontWeight: "600" },

  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 14 },
  gridCard: {
    width: "47%",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  gridImage: { width: "100%", height: 120, backgroundColor: SURFACE },
  gridBody: { padding: 10, gap: 2 },
  gridName: { fontSize: 15, fontWeight: "700", color: TEXT },
  gridPrice: { fontSize: 15, fontWeight: "800", color: BRAND },

  cta: { backgroundColor: SURFACE, borderRadius: 16, padding: 24, alignItems: "center", gap: 10 },
  ctaTitle: { fontSize: 18, fontWeight: "800", color: TEXT },
  ctaText: { color: MUTED, textAlign: "center", lineHeight: 20 },
  ctaBtn: { backgroundColor: BRAND, paddingHorizontal: 22, paddingVertical: 14, borderRadius: 12, marginTop: 4 },
  ctaBtnText: { color: "#fff", fontWeight: "800" },

  errorText: { color: "#dc2626", textAlign: "center" },
  retryBtn: { backgroundColor: BRAND, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  retryText: { color: "#fff", fontWeight: "700" },
});
