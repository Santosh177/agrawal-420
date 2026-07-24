import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCatalogStore } from "@/features/catalog/store";
import { categoryMeta } from "@/features/catalog/categories";
import type { CatalogProduct } from "@/features/catalog/model";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { ProductCard } from "@/components/ProductCard";
import { PackPickerSheet } from "@/components/PackPickerSheet";
import { Chip } from "@/components/ui/Chip";
import { colors, fonts, radius, space, type } from "@/theme";

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { products, loading, loaded, load, inCategory } = useCatalogStore();
  const [picker, setPicker] = useState<CatalogProduct | null>(null);
  const [sub, setSub] = useState<string>("All");

  useEffect(() => {
    load();
  }, [load]);

  const meta = categoryMeta(slug ?? "");
  const items = useMemo(() => (slug ? inCategory(slug) : []), [slug, products, inCategory]);
  const subs = useMemo(
    () => ["All", ...Array.from(new Set(items.map((p) => p.subcategory))).sort()],
    [items]
  );
  const shown = useMemo(
    () => (sub === "All" ? items : items.filter((p) => p.subcategory === sub)),
    [items, sub]
  );

  if (loading && !loaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.brand} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader title={meta.label} />

      <FlatList
        data={shown}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ProductCard product={item} onAdd={setPicker} />}
        ListHeaderComponent={
          <View>
            {/* Banner */}
            <View style={[styles.banner, { backgroundColor: meta.tint }]}>
              <Text style={styles.bannerEmoji}>{meta.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.bannerTitle, { color: meta.ink }]}>{meta.label}</Text>
                <Text style={styles.bannerBlurb}>{meta.blurb}</Text>
              </View>
            </View>

            {/* Subcategory chips */}
            <View style={styles.chipsRow}>
              {subs.map((s) => (
                <Chip key={s} label={s} active={s === sub} onPress={() => setSub(s)} />
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Popular in {meta.label}</Text>
              <Pressable
                onPress={() => router.push(`/listing/${slug}`)}
                hitSlop={6}
                style={styles.viewAll}
              >
                <Text style={styles.viewAllText}>View all</Text>
                <Ionicons name="chevron-forward" size={14} color={colors.info} />
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Nothing here yet</Text>
          </View>
        }
      />

      <BottomNav active="categories" />
      <PackPickerSheet product={picker} onClose={() => setPicker(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg },
  grid: { paddingHorizontal: space.lg, paddingBottom: space.xl, gap: space.md },
  row: { gap: space.md },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.lg,
    borderRadius: radius.lg,
    padding: space.xl,
    marginBottom: space.lg,
  },
  bannerEmoji: { fontSize: 44 },
  bannerTitle: { fontFamily: fonts.displayHeavy, fontSize: type.h1 },
  bannerBlurb: { fontFamily: fonts.medium, fontSize: type.sm, color: colors.textMuted, marginTop: 2 },
  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: space.sm, marginBottom: space.lg },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: space.md,
  },
  sectionTitle: { fontFamily: fonts.display, fontSize: type.h2, color: colors.brandInk },
  viewAll: { flexDirection: "row", alignItems: "center", gap: 2 },
  viewAllText: { fontFamily: fonts.semibold, fontSize: type.sm, color: colors.info },
  empty: { alignItems: "center", paddingTop: 40 },
  emptyText: { fontFamily: fonts.medium, color: colors.textMuted },
});
