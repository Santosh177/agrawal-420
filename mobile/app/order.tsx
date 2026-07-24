import { useMemo, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { computeBill } from "@/features/cart/bill";
import { useDeliveryStore } from "@/features/order/store";
import {
  buildChatpatOrderMessage,
  isDeliveryComplete,
  openWhatsApp,
} from "@/lib/whatsapp";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

export default function OrderScreen() {
  const router = useRouter();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const { details, set } = useDeliveryStore();
  const bill = computeBill(items);

  // Keyboard-aware scrolling: record each field's offset in the scroll content
  // and bring it above the keyboard when it gains focus.
  const scrollRef = useRef<ScrollView>(null);
  const yRef = useRef<Record<string, number>>({});
  const focusField = (key: string) => () => {
    const y = yRef.current[key];
    if (y != null) {
      setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, y - 16), animated: true }), 60);
    }
  };
  const layout = (key: string) => (e: { nativeEvent: { layout: { y: number } } }) => {
    yRef.current[key] = e.nativeEvent.layout.y;
  };

  const lines = useMemo(
    () =>
      items.map((i) => ({
        name: i.name,
        packLabel: i.packLabel,
        quantity: i.quantity,
        lineTotal: i.price * i.quantity,
      })),
    [items]
  );

  const message = useMemo(
    () => buildChatpatOrderMessage(lines, bill.itemCount, bill.total, details),
    [lines, bill.itemCount, bill.total, details]
  );
  const complete = isDeliveryComplete(details);

  const send = async () => {
    if (!complete) {
      toast.show("Please fill your delivery details", "error");
      return;
    }
    toast.show("Opening WhatsApp…", "info");
    const orderId = `CHT${Date.now().toString().slice(-6)}`;
    try {
      await openWhatsApp(message);
    } catch {
      // ignore — still show confirmation so the retailer can retry
    }
    router.push({
      pathname: "/order-sent",
      params: { orderId, total: String(bill.total), count: String(bill.itemCount) },
    });
  };

  if (items.length === 0) {
    return (
      <View style={styles.root}>
        <AppHeader title="Place order" showCart={false} />
        <View style={styles.emptyWrap}>
          <Text style={styles.empty}>Your cart is empty.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader title="Place order" showCart={false} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ paddingBottom: 220 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          {/* Order goes to */}
          <View style={styles.deskCard}>
            <View style={styles.deskIcon}>
              <Ionicons name="logo-whatsapp" size={22} color={colors.onBrand} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.deskLabel}>Order goes to</Text>
              <Text style={styles.deskName}>Chatpat Wholesale Desk</Text>
              <Text style={styles.deskSub}>Confirms stock, final rate & delivery on WhatsApp</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Delivery details</Text>

          <View style={styles.field} onLayout={layout("shopName")}>
            <Field label="Shop name" value={details.shopName} onChangeText={(v) => set({ shopName: v })} onFocus={focusField("shopName")} placeholder="e.g. Sharma Kirana Store" />
          </View>
          <View style={styles.field} onLayout={layout("contactName")}>
            <Field label="Contact name" value={details.contactName} onChangeText={(v) => set({ contactName: v })} onFocus={focusField("contactName")} placeholder="Your name" />
          </View>
          <View style={styles.field} onLayout={layout("mobile")}>
            <Field label="Mobile number" value={details.mobile} onChangeText={(v) => set({ mobile: v.replace(/\D/g, "").slice(0, 10) })} onFocus={focusField("mobile")} placeholder="10-digit mobile" keyboardType="phone-pad" />
          </View>
          <View style={styles.field} onLayout={layout("address")}>
            <Field label="Shop address" value={details.address} onChangeText={(v) => set({ address: v })} onFocus={focusField("address")} placeholder="Street, area, landmark" multiline />
          </View>
          <View style={[styles.field, styles.formRow]} onLayout={layout("city")}>
            <View style={{ flex: 1.4 }}>
              <Field label="City" value={details.city} onChangeText={(v) => set({ city: v })} onFocus={focusField("city")} placeholder="City" />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Pincode" value={details.pincode} onChangeText={(v) => set({ pincode: v.replace(/\D/g, "").slice(0, 6) })} onFocus={focusField("city")} placeholder="6-digit" keyboardType="number-pad" />
            </View>
          </View>

          {/* Live WhatsApp preview */}
          <Text style={styles.sectionTitle}>Order message preview</Text>
          <View style={styles.chatWrap}>
            <View style={styles.bubble}>
              <Text style={styles.bubbleText}>{message}</Text>
              <Text style={styles.bubbleTime}>
                {complete ? "Ready to send" : "Fill details to complete"} ·{" "}
                <Ionicons name="checkmark-done" size={12} color={colors.whatsapp} />
              </Text>
            </View>
          </View>

          {/* Summary */}
          <View style={styles.summary}>
            <Row label={`Items (${bill.itemCount})`} value={formatRupees(bill.subtotal)} />
            <Row label="GST (5%)" value={formatRupees(bill.gst)} />
            <Row label="Delivery" value={bill.freeDelivery ? "FREE" : formatRupees(bill.delivery)} />
            <View style={styles.sumDivider} />
            <Row label="Estimated total" value={formatRupees(bill.total)} bold />
          </View>
        </ScrollView>

        <View style={[styles.sticky, { paddingBottom: insets.bottom || space.md }]}>
          <Button
            label={complete ? "Send on WhatsApp" : "Fill delivery details to send"}
            variant="whatsapp"
            size="lg"
            icon="logo-whatsapp"
            disabled={!complete}
            onPress={send}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  onFocus,
  placeholder,
  keyboardType,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  onFocus?: () => void;
  placeholder?: string;
  keyboardType?: "default" | "phone-pad" | "number-pad";
  multiline?: boolean;
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMulti]}
        value={value}
        onChangeText={onChangeText}
        onFocus={onFocus}
        placeholder={placeholder}
        placeholderTextColor={colors.textFaint}
        keyboardType={keyboardType}
        multiline={multiline}
      />
    </View>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.sumRow}>
      <Text style={[styles.sumLabel, bold && styles.sumStrong]}>{label}</Text>
      <Text style={[styles.sumValue, bold && styles.sumStrong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  empty: { fontFamily: fonts.medium, color: colors.textMuted },
  deskCard: {
    flexDirection: "row",
    gap: space.md,
    alignItems: "center",
    backgroundColor: colors.successBg,
    marginHorizontal: space.lg,
    borderRadius: radius.lg,
    padding: space.lg,
  },
  deskIcon: { width: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.whatsapp, alignItems: "center", justifyContent: "center" },
  deskLabel: { fontFamily: fonts.medium, fontSize: type.xs, color: colors.whatsappInk },
  deskName: { fontFamily: fonts.display, fontSize: type.h4, color: colors.brandInk },
  deskSub: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: 1 },
  sectionTitle: { fontFamily: fonts.display, fontSize: type.h3, color: colors.brandInk, marginHorizontal: space.lg, marginTop: space.xl, marginBottom: space.md },
  field: { paddingHorizontal: space.lg, marginBottom: space.md },
  formRow: { flexDirection: "row", gap: space.md },
  fieldLabel: { fontFamily: fonts.medium, fontSize: type.sm, color: colors.text, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    fontFamily: fonts.body,
    fontSize: type.body,
    color: colors.text,
  },
  inputMulti: { height: 76, textAlignVertical: "top" },
  chatWrap: { marginHorizontal: space.lg, backgroundColor: "#E7F1E8", borderRadius: radius.lg, padding: space.md },
  bubble: { backgroundColor: colors.surface, borderRadius: radius.md, borderTopLeftRadius: 4, padding: space.md, ...shadow.sm },
  bubbleText: { fontFamily: fonts.body, fontSize: type.sm, color: colors.text, lineHeight: 20 },
  bubbleTime: { fontFamily: fonts.body, fontSize: type.xs, color: colors.textMuted, marginTop: space.sm, textAlign: "right" },
  summary: { backgroundColor: colors.surface, marginHorizontal: space.lg, marginTop: space.xl, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: space.lg },
  sumRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 4 },
  sumLabel: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted },
  sumValue: { fontFamily: fonts.medium, fontSize: type.body, color: colors.text },
  sumStrong: { fontFamily: fonts.bold, fontSize: type.h4, color: colors.brandInk },
  sumDivider: { height: 1, backgroundColor: colors.border, marginVertical: space.sm },
  sticky: {
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadow.md,
  },
});
