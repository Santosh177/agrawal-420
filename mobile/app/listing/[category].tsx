import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useCatalogStore } from "@/features/catalog/store";
import { categoryMeta } from "@/features/catalog/categories";
import type { CatalogProduct } from "@/features/catalog/model";
import {
  activeFilterCount,
  applyFilters,
  EMPTY_FILTERS,
  type Filters,
  type SortKey,
} from "@/features/catalog/filters";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { ProductCard } from "@/components/ProductCard";
import { PackPickerSheet } from "@/components/PackPickerSheet";
import { SortSheet } from "@/components/SortSheet";
import { FilterSheet } from "@/components/FilterSheet";
import { colors, fonts, radius, space, type } from "@/theme";

export default function ListingScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { products, loading, loaded, load, inCategory } = useCatalogStore();
  const [picker, setPicker] = useState<CatalogProduct | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>("popularity");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  useEffect(() => {
    load();
  }, [load]);

  const meta = categoryMeta(category ?? "");
  const base = useMemo(
    () => (category ? inCategory(category) : products),
    [category, products, inCategory]
  );
  const brands = useMemo(
    () => Array.from(new Set(base.map((p) => p.brand))).sort(),
    [base]
  );
  const list = useMemo(() => applyFilters(base, sort, filters), [base, sort, filters]);
  const filterCount = activeFilterCount(filters);

  if (loading && !loaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.brand} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader title={meta.label} subtitle={`${list.length} products`} />

      <View style={styles.toolbar}>
        <ToolbarBtn icon="swap-vertical" label="Sort" onPress={() => setSortOpen(true)} />
        <View style={styles.divider} />
        <ToolbarBtn
          icon="options-outline"
          label="Filter"
          dot={filterCount > 0}
          count={filterCount}
          onPress={() => setFilterOpen(true)}
        />
      </View>

      <FlatList
        data={list}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ProductCard product={item} onAdd={setPicker} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={40} color={colors.borderStrong} />
            <Text style={styles.emptyText}>No products match your filters</Text>
          </View>
        }
      />

      <BottomNav active="categories" />
      <PackPickerSheet product={picker} onClose={() => setPicker(null)} />
      <SortSheet visible={sortOpen} value={sort} onClose={() => setSortOpen(false)} onSelect={setSort} />
      <FilterSheet
        visible={filterOpen}
        value={filters}
        brands={brands}
        onClose={() => setFilterOpen(false)}
        onApply={setFilters}
      />
    </View>
  );
}

function ToolbarBtn({
  icon,
  label,
  onPress,
  dot,
  count,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  dot?: boolean;
  count?: number;
}) {
  return (
    <Pressable style={styles.toolBtn} onPress={onPress}>
      <Ionicons name={icon} size={18} color={colors.brandInk} />
      <Text style={styles.toolLabel}>
        {label}
        {count ? ` · ${count}` : ""}
      </Text>
      {dot && <View style={styles.dot} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg },
  toolbar: {
    flexDirection: "row",
    marginHorizontal: space.lg,
    marginBottom: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toolBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },
  toolLabel: { fontFamily: fonts.semibold, fontSize: type.body, color: colors.brandInk },
  divider: { width: 1, backgroundColor: colors.border, marginVertical: 8 },
  dot: { width: 7, height: 7, borderRadius: 999, backgroundColor: colors.info },
  grid: { paddingHorizontal: space.lg, paddingBottom: space.xl, gap: space.md },
  row: { gap: space.md },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: space.md },
  emptyText: { fontFamily: fonts.medium, fontSize: type.body, color: colors.textMuted },
});
