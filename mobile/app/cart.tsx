import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { computeBill } from "@/features/cart/bill";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

export default function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const update = useCartStore((s) => s.updateQuantity);
  const remove = useCartStore((s) => s.removeItem);
  const bill = computeBill(items);

  if (items.length === 0) {
    return (
      <View style={styles.root}>
        <AppHeader title="My cart" showCart={false} />
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySub}>Add some wholesale snacks to get started.</Text>
          <View style={{ marginTop: space.lg }}>
            <Button label="Explore snacks" icon="storefront-outline" fullWidth={false} onPress={() => router.replace("/")} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader title="My cart" subtitle={`${bill.itemCount} items`} showCart={false} />

      <ScrollView contentContainerStyle={{ paddingBottom: 180 }} showsVerticalScrollIndicator={false}>
        {/* Items */}
        <View style={styles.items}>
          {items.map((i) => (
            <View key={`${i.productId}__${i.packId}`} style={styles.row}>
              {i.imageUrl ? (
                <Image source={{ uri: i.imageUrl }} style={styles.thumb} />
              ) : (
                <View style={[styles.thumb, styles.ph]}>
                  <Ionicons name="fast-food-outline" size={22} color={colors.borderStrong} />
                </View>
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.rowBrand}>{i.brand}</Text>
                <Text style={styles.rowName} numberOfLines={2}>{i.name}</Text>
                <Text style={styles.rowPack}>{i.packLabel}</Text>
                <View style={styles.rowFooter}>
                  <Text style={styles.rowPrice}>{formatRupees(i.price * i.quantity)}</Text>
                  <QuantityStepper
                    value={i.quantity}
                    size="sm"
                    tone="light"
                    max={i.maxStock}
                    onChange={(n) => update(i.productId, i.packId, n)}
                  />
                </View>
              </View>
              <Pressable hitSlop={8} style={styles.del} onPress={() => remove(i.productId, i.packId)}>
                <Ionicons name="trash-outline" size={18} color={colors.textFaint} />
              </Pressable>
            </View>
          ))}
        </View>

        {/* Bill details */}
        <View style={styles.bill}>
          <Text style={styles.billTitle}>Bill details</Text>
          <BillRow label="Item total (MRP)" value={formatRupees(bill.itemTotalMrp)} />
          <BillRow label="Wholesale discount" value={`− ${formatRupees(bill.wholesaleDiscount)}`} good />
          <BillRow
            label="Delivery"
            value={bill.freeDelivery ? "FREE" : formatRupees(bill.delivery)}
            good={bill.freeDelivery}
          />
          <BillRow label="GST (5%)" value={formatRupees(bill.gst)} />
          <View style={styles.billDivider} />
          <BillRow label="Estimated total" value={formatRupees(bill.total)} bold />
          <Text style={styles.indicative}>
            Prices are indicative — the wholesale desk confirms the final rate on WhatsApp.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={[styles.sticky, { paddingBottom: insets.bottom || space.md }]}>
        <View style={styles.stickyPrice}>
          <Text style={styles.stickyLabel}>Total</Text>
          <Text style={styles.stickyTotal}>{formatRupees(bill.total)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Button label="Place order on WhatsApp" variant="whatsapp" icon="logo-whatsapp" onPress={() => router.push("/order")} />
        </View>
      </View>
    </View>
  );
}

function BillRow({ label, value, bold, good }: { label: string; value: string; bold?: boolean; good?: boolean }) {
  return (
    <View style={styles.billRow}>
      <Text style={[styles.billLabel, bold && styles.billStrong]}>{label}</Text>
      <Text style={[styles.billValue, bold && styles.billStrong, good && { color: colors.success }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: space.xl },
  emptyEmoji: { fontSize: 64, marginBottom: space.md },
  emptyTitle: { fontFamily: fonts.display, fontSize: type.h1, color: colors.brandInk },
  emptySub: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted, marginTop: 4, textAlign: "center" },
  items: { paddingHorizontal: space.lg, marginTop: space.lg, gap: space.md },
  row: {
    flexDirection: "row",
    gap: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.md,
    ...shadow.sm,
  },
  thumb: { width: 68, height: 68, borderRadius: radius.md, backgroundColor: colors.surfaceAlt },
  ph: { alignItems: "center", justifyContent: "center" },
  rowBrand: { fontFamily: fonts.semibold, fontSize: type.xs, color: colors.info, textTransform: "uppercase" },
  rowName: { fontFamily: fonts.semibold, fontSize: type.body, color: colors.text },
  rowPack: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: 1 },
  rowFooter: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: space.sm },
  rowPrice: { fontFamily: fonts.bold, fontSize: type.h4, color: colors.brandInk },
  del: { padding: 4 },
  bill: {
    backgroundColor: colors.surface,
    marginHorizontal: space.lg,
    marginTop: space.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
  },
  billTitle: { fontFamily: fonts.display, fontSize: type.h3, color: colors.brandInk, marginBottom: space.md },
  billRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 5 },
  billLabel: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted },
  billValue: { fontFamily: fonts.medium, fontSize: type.body, color: colors.text },
  billStrong: { fontFamily: fonts.bold, fontSize: type.h4, color: colors.brandInk },
  billDivider: { height: 1, backgroundColor: colors.border, marginVertical: space.sm },
  indicative: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textFaint, marginTop: space.sm, lineHeight: 16 },
  sticky: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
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
  stickyLabel: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted },
  stickyTotal: { fontFamily: fonts.bold, fontSize: type.h2, color: colors.brandInk },
});
