import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ScrollView as HScrollView } from "react-native-gesture-handler";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCatalogStore } from "@/features/catalog/store";
import { useRecentStore } from "@/features/catalog/recent";
import { CATEGORIES } from "@/features/catalog/categories";
import type { CatalogProduct } from "@/features/catalog/model";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { ProductRail } from "@/components/ProductRail";
import { PackPickerSheet } from "@/components/PackPickerSheet";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

const { width } = Dimensions.get("window");
const BANNER_W = width - space.lg * 2;

const BANNERS = [
  { title: "Flat ₹100 off", sub: "on your first wholesale order", bg: colors.brand, fg: colors.onBrand, emoji: "🎉" },
  { title: "Free delivery", sub: "on orders above ₹999", bg: colors.info, fg: colors.onBrand, emoji: "🚚" },
];

export default function HomeScreen() {
  const router = useRouter();
  const { products, loading, loaded, error, load } = useCatalogStore();
  const recentIds = useRecentStore((s) => s.ids);
  const [refreshing, setRefreshing] = useState(false);
  const [picker, setPicker] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }, [load]);

  const rails = useMemo(() => {
    const byRating = [...products].sort((a, b) => b.rating - a.rating);
    const deals = [...products].filter((p) => p.discountPct > 0).sort((a, b) => b.discountPct - a.discountPct);
    const namkeen = products.filter((p) => p.category.toLowerCase() === "namkeen");
    const recent = recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean) as CatalogProduct[];
    return {
      best: byRating.slice(0, 10),
      deals: deals.slice(0, 10),
      namkeen: namkeen.slice(0, 10),
      recent: recent.slice(0, 10),
    };
  }, [products, recentIds]);

  const cats = useMemo(() => {
    const present = new Set(products.map((p) => p.category.toLowerCase()));
    const listed = CATEGORIES.filter((c) => present.has(c.slug));
    return listed.length ? listed : CATEGORIES;
  }, [products]);

  if (loading && !loaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.brand} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader variant="brand" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.brand} />
        }
      >
        {/* Search */}
        <Pressable style={styles.search} onPress={() => router.push("/search")}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <Text style={styles.searchText}>Search namkeen, biscuits, papad…</Text>
        </Pressable>

        {/* Promo banners */}
        <HScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={BANNER_W + space.md}
          contentContainerStyle={styles.banners}
        >
          {BANNERS.map((b) => (
            <View key={b.title} style={[styles.banner, { width: BANNER_W, backgroundColor: b.bg }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.bannerTitle, { color: b.fg }]}>{b.title}</Text>
                <Text style={[styles.bannerSub, { color: b.fg }]}>{b.sub}</Text>
              </View>
              <Text style={styles.bannerEmoji}>{b.emoji}</Text>
            </View>
          ))}
        </HScrollView>

        {/* Category rail */}
        <View style={styles.catHeader}>
          <Text style={styles.sectionTitle}>Shop by category</Text>
        </View>
        <HScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRail}>
          {cats.map((c) => (
            <Pressable key={c.slug} style={styles.cat} onPress={() => router.push(`/category/${c.slug}`)}>
              <View style={[styles.catIcon, { backgroundColor: c.tint }]}>
                <Text style={styles.catEmoji}>{c.emoji}</Text>
              </View>
              <Text style={styles.catLabel}>{c.label}</Text>
            </Pressable>
          ))}
        </HScrollView>

        {error && <Text style={styles.error}>{error}</Text>}

        <ProductRail title="Best sellers" products={rails.best} onAdd={setPicker} />
        <ProductRail title="Deals of the day" products={rails.deals} onAdd={setPicker} />
        <ProductRail
          title="Popular namkeen"
          products={rails.namkeen}
          onAdd={setPicker}
          onSeeAll={() => router.push("/listing/namkeen")}
        />
        <ProductRail title="Recently viewed" products={rails.recent} onAdd={setPicker} />

        <View style={{ height: space.xxl }} />
      </ScrollView>

      <BottomNav active="home" />
      <PackPickerSheet product={picker} onClose={() => setPicker(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg },
  content: { paddingBottom: space.lg },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    marginHorizontal: space.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingVertical: 13,
    ...shadow.sm,
  },
  searchText: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted },
  banners: { paddingHorizontal: space.lg, gap: space.md, marginTop: space.lg },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.lg,
    padding: space.xl,
    ...shadow.sm,
  },
  bannerTitle: { fontFamily: fonts.displayHeavy, fontSize: type.h1, marginBottom: 2 },
  bannerSub: { fontFamily: fonts.medium, fontSize: type.sm, opacity: 0.9 },
  bannerEmoji: { fontSize: 44 },
  catHeader: { paddingHorizontal: space.lg, marginTop: space.xl },
  sectionTitle: { fontFamily: fonts.display, fontSize: type.h2, color: colors.brandInk },
  catRail: { paddingHorizontal: space.lg, gap: space.lg, marginTop: space.md },
  cat: { alignItems: "center", gap: 6, width: 68 },
  catIcon: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  catEmoji: { fontSize: 28 },
  catLabel: { fontFamily: fonts.medium, fontSize: type.xs, color: colors.text, textAlign: "center" },
  error: { color: colors.danger, fontFamily: fonts.medium, textAlign: "center", marginTop: space.lg, paddingHorizontal: space.lg },
});
