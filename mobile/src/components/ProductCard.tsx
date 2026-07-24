import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { CatalogProduct } from "@/features/catalog/model";
import { useCartStore } from "@/features/cart/store";
import { Badge } from "@/components/ui/Badge";
import { Stars } from "@/components/ui/Stars";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

interface Props {
  product: CatalogProduct;
  layout?: "grid" | "rail";
  onAdd: (p: CatalogProduct) => void; // opens the pack picker
}

export function ProductCard({ product, layout = "grid", onAdd }: Props) {
  const router = useRouter();
  const qty = useCartStore((s) => s.quantityOf(product.id, product.defaultPackId));
  const update = useCartStore((s) => s.updateQuantity);

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      style={({ pressed }) => [
        styles.card,
        layout === "rail" ? styles.rail : styles.grid,
        { opacity: pressed ? 0.94 : 1 },
      ]}
    >
      <View style={styles.imageWrap}>
        {product.images[0] ? (
          <Image source={{ uri: product.images[0] }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]}>
            <Ionicons name="fast-food-outline" size={30} color={colors.borderStrong} />
          </View>
        )}
        {product.discountPct > 0 && (
          <View style={styles.discountBadge}>
            <Badge label={`${product.discountPct}% OFF`} bg={colors.info} small />
          </View>
        )}
        {!product.inStock && (
          <View style={styles.oosOverlay}>
            <Badge label="Out of stock" bg={colors.brandInk} />
          </View>
        )}
      </View>

      <View style={styles.body}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.pack}>{product.packs[0]?.label}</Text>
          <Stars rating={product.rating} compact />
        </View>

        <View style={styles.footer}>
          <View style={styles.priceBlock}>
            <Text style={styles.price}>{formatRupees(product.price)}</Text>
            {product.mrp > product.price && (
              <Text style={styles.mrp}>{formatRupees(product.mrp)}</Text>
            )}
          </View>

          {!product.inStock ? (
            <Ionicons name="notifications-outline" size={20} color={colors.textFaint} />
          ) : qty > 0 ? (
            <QuantityStepper
              value={qty}
              size="sm"
              max={product.stock}
              onChange={(n) => update(product.id, product.defaultPackId, n)}
            />
          ) : (
            <Pressable
              onPress={() => onAdd(product)}
              hitSlop={6}
              style={({ pressed }) => [styles.addBtn, { opacity: pressed ? 0.8 : 1 }]}
            >
              <Ionicons name="add" size={22} color={colors.brandInk} />
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    ...shadow.sm,
  },
  grid: { flex: 1 },
  rail: { width: 168 },
  imageWrap: { position: "relative" },
  image: { width: "100%", height: 128, backgroundColor: colors.surfaceAlt },
  imagePlaceholder: { alignItems: "center", justifyContent: "center" },
  discountBadge: { position: "absolute", top: 8, left: 8 },
  oosOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(251,241,226,0.72)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { padding: space.md, gap: 3 },
  brand: { fontFamily: fonts.semibold, fontSize: type.xs, color: colors.info, textTransform: "uppercase", letterSpacing: 0.4 },
  name: { fontFamily: fonts.semibold, fontSize: type.body, color: colors.text, minHeight: 38 },
  metaRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 2 },
  pack: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: space.sm },
  priceBlock: { flexDirection: "row", alignItems: "baseline", gap: 5 },
  price: { fontFamily: fonts.bold, fontSize: type.h4, color: colors.brandInk },
  mrp: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textFaint, textDecorationLine: "line-through" },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
});
