import { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCatalogStore } from "@/features/catalog/store";
import type { CatalogProduct } from "@/features/catalog/model";
import { ProductCard } from "@/components/ProductCard";
import { PackPickerSheet } from "@/components/PackPickerSheet";
import { colors, fonts, radius, space, type } from "@/theme";

const SUGGESTIONS = ["Namkeen", "Bhujia", "Biscuits", "Papad", "Chips", "Sev"];

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { products, load } = useCatalogStore();
  const inputRef = useRef<TextInput>(null);
  const [q, setQ] = useState("");
  const [picker, setPicker] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    load();
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, [load]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.subcategory.toLowerCase().includes(term)
    );
  }, [q, products]);

  return (
    <View style={styles.root}>
      {/* Search bar header */}
      <View style={[styles.header, { paddingTop: insets.top + space.sm }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.back}>
          <Ionicons name="chevron-back" size={24} color={colors.brandInk} />
        </Pressable>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={q}
            onChangeText={setQ}
            placeholder="Search namkeen, biscuits, papad…"
            placeholderTextColor={colors.textFaint}
            returnKeyType="search"
            autoCorrect={false}
          />
          {q.length > 0 && (
            <Pressable onPress={() => setQ("")} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.textFaint} />
            </Pressable>
          )}
        </View>
      </View>

      {q.trim() === "" ? (
        <View style={styles.suggestions}>
          <Text style={styles.suggestTitle}>Popular searches</Text>
          <View style={styles.chips}>
            {SUGGESTIONS.map((s) => (
              <Pressable key={s} style={styles.chip} onPress={() => setQ(s)}>
                <Ionicons name="trending-up" size={14} color={colors.info} />
                <Text style={styles.chipText}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(p) => p.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={styles.count}>
              {results.length} result{results.length === 1 ? "" : "s"} for “{q.trim()}”
            </Text>
          }
          renderItem={({ item }) => <ProductCard product={item} onAdd={setPicker} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="sad-outline" size={40} color={colors.borderStrong} />
              <Text style={styles.emptyText}>No snacks match “{q.trim()}”</Text>
            </View>
          }
        />
      )}

      <PackPickerSheet product={picker} onClose={() => setPicker(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
  },
  back: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingVertical: 11,
  },
  input: { flex: 1, fontFamily: fonts.body, fontSize: type.body, color: colors.text, padding: 0 },
  suggestions: { padding: space.lg },
  suggestTitle: { fontFamily: fonts.display, fontSize: type.h3, color: colors.brandInk, marginBottom: space.md },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipText: { fontFamily: fonts.medium, fontSize: type.sm, color: colors.text },
  count: { fontFamily: fonts.medium, fontSize: type.sm, color: colors.textMuted, marginBottom: space.md },
  grid: { paddingHorizontal: space.lg, paddingBottom: space.xl, gap: space.md },
  row: { gap: space.md },
  empty: { alignItems: "center", paddingTop: 60, gap: space.md },
  emptyText: { fontFamily: fonts.medium, fontSize: type.body, color: colors.textMuted },
});
