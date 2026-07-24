import { Pressable, StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import type { CatalogProduct } from "@/features/catalog/model";
import { ProductCard } from "@/components/ProductCard";
import { colors, fonts, space, type } from "@/theme";

interface Props {
  title: string;
  products: CatalogProduct[];
  onAdd: (p: CatalogProduct) => void;
  onSeeAll?: () => void;
}

export function ProductRail({ title, products, onAdd, onSeeAll }: Props) {
  if (!products.length) return null;
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAll && (
          <Pressable onPress={onSeeAll} hitSlop={6} style={styles.seeAll}>
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.info} />
          </Pressable>
        )}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} layout="rail" onAdd={onAdd} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: space.xl },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: space.lg,
    marginBottom: space.md,
  },
  title: { fontFamily: fonts.display, fontSize: type.h2, color: colors.brandInk },
  seeAll: { flexDirection: "row", alignItems: "center", gap: 2 },
  seeAllText: { fontFamily: fonts.semibold, fontSize: type.sm, color: colors.info },
  rail: { paddingHorizontal: space.lg, gap: space.md },
});
