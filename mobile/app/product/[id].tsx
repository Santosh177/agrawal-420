import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScrollView as HScrollView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCatalogStore } from "@/features/catalog/store";
import { useRecentStore } from "@/features/catalog/recent";
import { getProduct } from "@/api/products";
import { toCatalogProduct, type CatalogProduct, type Pack } from "@/features/catalog/model";
import { useCartStore } from "@/features/cart/store";
import { AppHeader } from "@/components/AppHeader";
import { ProductRail } from "@/components/ProductRail";
import { PackPickerSheet } from "@/components/PackPickerSheet";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { Badge } from "@/components/ui/Badge";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useToast } from "@/components/ui/Toast";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

const { width } = Dimensions.get("window");

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const insets = useSafeAreaInsets();

  const { products, byId, load } = useCatalogStore();
  const visit = useRecentStore((s) => s.visit);
  const addItem = useCartStore((s) => s.addItem);
  const cartQty = useCartStore((s) => s.quantityOf);

  const [fetched, setFetched] = useState<CatalogProduct | null>(null);
  const [packId, setPackId] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [wish, setWish] = useState(false);
  const [gallery, setGallery] = useState(0);
  const [open, setOpen] = useState<string | null>("description");
  const [related, setRelated] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    load();
  }, [load]);

  const product = useMemo(
    () => (id ? byId(id) : undefined) ?? fetched ?? undefined,
    [id, products, fetched, byId]
  );

  useEffect(() => {
    if (id && !product) {
      getProduct(id)
        .then((dto) => setFetched(toCatalogProduct(dto)))
        .catch(() => {});
    }
  }, [id, product]);

  useEffect(() => {
    if (product) {
      setPackId((prev) => prev ?? product.defaultPackId);
      visit(product.id);
    }
  }, [product, visit]);

  if (!product) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.brand} size="large" />
      </View>
    );
  }

  const pack: Pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];
  const inCart = cartQty(product.id, pack.id) > 0;
  const relatedItems = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 8);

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
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title={product.brand}
        actions={
          <>
            <Pressable hitSlop={8} style={styles.hIcon} onPress={() => toast.show("Share coming soon", "info")}>
              <Ionicons name="share-social-outline" size={20} color={colors.brandInk} />
            </Pressable>
            <Pressable hitSlop={8} style={styles.hIcon} onPress={() => setWish((w) => !w)}>
              <Ionicons name={wish ? "heart" : "heart-outline"} size={20} color={wish ? colors.danger : colors.brandInk} />
            </Pressable>
          </>
        }
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Gallery */}
        <View>
          <HScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => setGallery(Math.round(e.nativeEvent.contentOffset.x / width))}
          >
            {(product.images.length ? product.images : [""]).map((uri, i) => (
              <View key={i} style={styles.galleryItem}>
                {uri ? (
                  <Image source={{ uri }} style={styles.galleryImg} />
                ) : (
                  <View style={[styles.galleryImg, styles.ph]}>
                    <Ionicons name="fast-food-outline" size={60} color={colors.borderStrong} />
                  </View>
                )}
              </View>
            ))}
          </HScrollView>
          {product.images.length > 1 && (
            <View style={styles.dots}>
              {product.images.map((_, i) => (
                <View key={i} style={[styles.gdot, { opacity: i === gallery ? 1 : 0.35 }]} />
              ))}
            </View>
          )}
        </View>

        <View style={styles.body}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <View style={{ marginTop: 6 }}>
            <Stars rating={product.rating} reviews={product.reviews} />
          </View>

          {/* Price block */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatRupees(pack.price)}</Text>
            {pack.mrp > pack.price && <Text style={styles.mrp}>{formatRupees(pack.mrp)}</Text>}
            {pack.mrp > pack.price && (
              <Badge label={`${Math.round((1 - pack.price / pack.mrp) * 100)}% OFF`} bg={colors.successBg} fg={colors.success} />
            )}
          </View>
          <Text style={styles.taxNote}>Selected pack price · inclusive of GST</Text>

          {/* Pack selector */}
          <Text style={styles.blockTitle}>Choose pack size</Text>
          <View style={styles.packs}>
            {product.packs.map((p) => {
              const on = p.id === pack.id;
              return (
                <Pressable
                  key={p.id}
                  onPress={() => setPackId(p.id)}
                  style={[styles.packChip, { borderColor: on ? colors.brand : colors.border, backgroundColor: on ? colors.yellowSoft : colors.surface }]}
                >
                  <Text style={[styles.packLabel, { color: on ? colors.brandInk : colors.text }]}>{p.label}</Text>
                  <Text style={styles.packPer}>{p.perPieceLabel}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Quantity */}
          <View style={styles.qtyRow}>
            <Text style={styles.blockTitle}>Quantity</Text>
            <QuantityStepper value={qty} onChange={setQty} max={product.stock} />
          </View>

          {/* Delivery info */}
          <View style={styles.delivery}>
            <Ionicons name="bicycle-outline" size={20} color={colors.info} />
            <Text style={styles.deliveryText}>Delivered by the Chatpat wholesale desk · confirmed on WhatsApp</Text>
          </View>

          {/* Expandable info */}
          <View style={styles.sections}>
            <Section title="Description" open={open === "description"} onToggle={() => setOpen(open === "description" ? null : "description")}>
              {product.description || "Freshly made, crunchy and authentic — a wholesale favourite."}
            </Section>
            <Section title="Ingredients" open={open === "ingredients"} onToggle={() => setOpen(open === "ingredients" ? null : "ingredients")}>
              Gram flour, edible vegetable oil, spices & condiments, iodised salt.
            </Section>
            <Section title="Nutrition (per 100g)" open={open === "nutrition"} onToggle={() => setOpen(open === "nutrition" ? null : "nutrition")}>
              Energy 520 kcal · Protein 12g · Carbohydrate 48g · Fat 30g.
            </Section>
            <Section title="Storage" open={open === "storage"} onToggle={() => setOpen(open === "storage" ? null : "storage")}>
              Store in a cool, dry place away from direct sunlight.
            </Section>
            <Section title="Manufacturer & shelf life" open={open === "mfg"} onToggle={() => setOpen(open === "mfg" ? null : "mfg")}>
              Packed by Chatpat Foods, Jaipur · Best before 4 months from manufacture.
            </Section>
          </View>
        </View>

        <ProductRail
          title="You may also like"
          products={relatedItems}
          onAdd={setRelated}
          onSeeAll={() => router.push(`/listing/${product.category}`)}
        />
      </ScrollView>

      {/* Sticky add to cart */}
      <View style={[styles.sticky, { paddingBottom: insets.bottom || space.md }]}>
        <View style={styles.stickyPrice}>
          <Text style={styles.stickyTotal}>{formatRupees(pack.price * qty)}</Text>
          <Text style={styles.stickyPack}>{pack.label}</Text>
        </View>
        <View style={{ flex: 1 }}>
          {inCart ? (
            <Button label="Go to cart" icon="arrow-forward" onPress={() => router.push("/cart")} />
          ) : (
            <Button label="Add to cart" icon="cart" disabled={!product.inStock} onPress={add} />
          )}
        </View>
      </View>

      <PackPickerSheet product={related} onClose={() => setRelated(null)} />
    </View>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Pressable style={styles.sectionHead} onPress={onToggle}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={18} color={colors.textMuted} />
      </Pressable>
      {open && <Text style={styles.sectionBody}>{children}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg },
  hIcon: { width: 42, height: 42, borderRadius: radius.pill, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  galleryItem: { width, alignItems: "center", justifyContent: "center" },
  galleryImg: { width: width - space.xl * 2, height: width - space.xl * 2, borderRadius: radius.xl, backgroundColor: colors.surface, marginTop: space.sm },
  ph: { alignItems: "center", justifyContent: "center" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginTop: space.md },
  gdot: { width: 7, height: 7, borderRadius: 999, backgroundColor: colors.brand },
  body: { paddingHorizontal: space.lg, paddingTop: space.lg },
  brand: { fontFamily: fonts.semibold, fontSize: type.sm, color: colors.info, textTransform: "uppercase", letterSpacing: 0.5 },
  name: { fontFamily: fonts.display, fontSize: type.h1, color: colors.brandInk, marginTop: 2 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: space.sm, marginTop: space.lg },
  price: { fontFamily: fonts.bold, fontSize: type.display, color: colors.brandInk },
  mrp: { fontFamily: fonts.body, fontSize: type.h4, color: colors.textFaint, textDecorationLine: "line-through" },
  taxNote: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: 4 },
  blockTitle: { fontFamily: fonts.display, fontSize: type.h3, color: colors.brandInk, marginTop: space.xl, marginBottom: space.md },
  packs: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  packChip: { paddingHorizontal: space.lg, paddingVertical: space.md, borderRadius: radius.md, borderWidth: 1.5, minWidth: 96 },
  packLabel: { fontFamily: fonts.semibold, fontSize: type.body },
  packPer: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: 2 },
  qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  delivery: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.md,
    marginTop: space.xl,
  },
  deliveryText: { flex: 1, fontFamily: fonts.medium, fontSize: type.sm, color: colors.text },
  sections: { marginTop: space.lg },
  section: { borderBottomWidth: 1, borderBottomColor: colors.border },
  sectionHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: space.lg },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: type.h4, color: colors.brandInk },
  sectionBody: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted, lineHeight: 22, paddingBottom: space.lg },
  sticky: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadow.md,
  },
  stickyPrice: { justifyContent: "center" },
  stickyTotal: { fontFamily: fonts.bold, fontSize: type.h2, color: colors.brandInk },
  stickyPack: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted },
});
