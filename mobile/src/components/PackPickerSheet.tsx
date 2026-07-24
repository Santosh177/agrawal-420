import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { CatalogProduct, Pack } from "@/features/catalog/model";
import { useCartStore } from "@/features/cart/store";
import { useToast } from "@/components/ui/Toast";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, space, type } from "@/theme";

interface Props {
  product: CatalogProduct | null;
  onClose: () => void;
}

export function PackPickerSheet({ product, onClose }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToast();
  const [packId, setPackId] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setPackId(product.defaultPackId);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;
  const pack: Pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];

  const add = () => {
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      imageUrl: product.images[0] ?? "",
      packId: pack.id,
      packLabel: pack.label,
      price: pack.price,
      mrp: pack.mrp,
      quantity: qty,
      maxStock: product.stock,
    });
    toast.show("Added to cart");
    onClose();
  };

  return (
    <BottomSheet
      visible={product !== null}
      onClose={onClose}
      title="Choose pack size"
      footer={
        <>
          <View style={styles.footerPrice}>
            <Text style={styles.footerLabel}>Total</Text>
            <Text style={styles.footerTotal}>{formatRupees(pack.price * qty)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Add to cart" icon="cart" onPress={add} />
          </View>
        </>
      }
    >
      <View style={styles.head}>
        {product.images[0] ? (
          <Image source={{ uri: product.images[0] }} style={styles.thumb} />
        ) : (
          <View style={[styles.thumb, styles.ph]}>
            <Ionicons name="fast-food-outline" size={22} color={colors.borderStrong} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
        </View>
      </View>

      <ScrollView style={{ maxHeight: 300 }} showsVerticalScrollIndicator={false}>
        {product.packs.map((p) => {
          const on = p.id === pack.id;
          return (
            <Pressable
              key={p.id}
              onPress={() => setPackId(p.id)}
              style={[styles.pack, { borderColor: on ? colors.brand : colors.border, backgroundColor: on ? colors.yellowSoft : colors.surface }]}
            >
              <View style={[styles.radio, { borderColor: on ? colors.brand : colors.borderStrong }]}>
                {on && <View style={styles.radioDot} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.packLabel}>{p.label}</Text>
                <Text style={styles.perPiece}>{p.perPieceLabel}</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.packPrice}>{formatRupees(p.price)}</Text>
                {p.mrp > p.price && <Text style={styles.packMrp}>{formatRupees(p.mrp)}</Text>}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.qtyRow}>
        <Text style={styles.qtyLabel}>Quantity</Text>
        <QuantityStepper value={qty} onChange={setQty} max={product.stock} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: "row", gap: space.md, alignItems: "center", marginBottom: space.lg },
  thumb: { width: 56, height: 56, borderRadius: radius.md, backgroundColor: colors.surfaceAlt },
  ph: { alignItems: "center", justifyContent: "center" },
  brand: { fontFamily: fonts.semibold, fontSize: type.xs, color: colors.info, textTransform: "uppercase" },
  name: { fontFamily: fonts.semibold, fontSize: type.h4, color: colors.text },
  pack: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    marginBottom: space.sm,
  },
  radio: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  radioDot: { width: 11, height: 11, borderRadius: 999, backgroundColor: colors.brand },
  packLabel: { fontFamily: fonts.semibold, fontSize: type.body, color: colors.text },
  perPiece: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: 1 },
  packPrice: { fontFamily: fonts.bold, fontSize: type.h4, color: colors.brandInk },
  packMrp: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textFaint, textDecorationLine: "line-through" },
  qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: space.lg },
  qtyLabel: { fontFamily: fonts.semibold, fontSize: type.h4, color: colors.text },
  footerPrice: { justifyContent: "center" },
  footerLabel: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted },
  footerTotal: { fontFamily: fonts.bold, fontSize: type.h3, color: colors.brandInk },
});
