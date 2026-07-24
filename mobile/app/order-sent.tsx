import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { openWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { formatRupees } from "@/lib/format";
import { colors, fonts, radius, shadow, space, type } from "@/theme";

export default function OrderSentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { orderId, total, count } = useLocalSearchParams<{
    orderId: string;
    total: string;
    count: string;
  }>();
  const clear = useCartStore((s) => s.clear);

  const scale = useRef(new Animated.Value(0)).current;
  const ring = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 5, tension: 80 }),
      Animated.timing(ring, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [scale, ring]);

  const continueShopping = () => {
    clear();
    router.replace("/");
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.ring,
            { opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] }), transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 2.2] }) }] },
          ]}
        />
        <Animated.View style={[styles.check, { transform: [{ scale }] }]}>
          <Ionicons name="checkmark" size={56} color={colors.onBrand} />
        </Animated.View>

        <Text style={styles.title}>Order sent on WhatsApp</Text>
        <Text style={styles.sub}>The Chatpat wholesale desk will confirm stock and the final rate shortly.</Text>

        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Order ID</Text>
            <Text style={styles.cardValue}>{orderId ?? "—"}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Status</Text>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Awaiting confirmation</Text>
            </View>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Estimated total</Text>
            <Text style={styles.cardValue}>{total ? formatRupees(Number(total)) : "—"}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Items</Text>
            <Text style={styles.cardValue}>{count ?? "0"}</Text>
          </View>
        </View>

        <View style={styles.waCard}>
          <Ionicons name="logo-whatsapp" size={20} color={colors.whatsapp} />
          <Text style={styles.waText}>Order message delivered to Chatpat Wholesale Desk</Text>
          <Ionicons name="checkmark-done" size={18} color={colors.whatsapp} />
        </View>
      </View>

      <View style={[styles.actions, { paddingBottom: insets.bottom || space.lg }]}>
        <Button label="Open WhatsApp chat" variant="whatsapp" icon="logo-whatsapp" onPress={() => openWhatsApp("Hi Chatpat, following up on my order " + (orderId ?? "")).catch(() => {})} />
        <Button label="Continue shopping" variant="outline" onPress={continueShopping} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: space.xl },
  ring: { position: "absolute", top: "50%", width: 96, height: 96, borderRadius: 999, backgroundColor: colors.whatsapp, marginTop: -220 },
  check: {
    width: 96,
    height: 96,
    borderRadius: 999,
    backgroundColor: colors.whatsapp,
    alignItems: "center",
    justifyContent: "center",
    ...shadow.md,
  },
  title: { fontFamily: fonts.display, fontSize: type.h1, color: colors.brandInk, marginTop: space.xl, textAlign: "center" },
  sub: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted, marginTop: space.sm, textAlign: "center", lineHeight: 22 },
  card: {
    alignSelf: "stretch",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
    marginTop: space.xl,
    gap: 4,
  },
  cardRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 6 },
  cardLabel: { fontFamily: fonts.body, fontSize: type.body, color: colors.textMuted },
  cardValue: { fontFamily: fonts.bold, fontSize: type.body, color: colors.brandInk },
  statusPill: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: colors.yellowSoft, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  statusDot: { width: 7, height: 7, borderRadius: 999, backgroundColor: colors.info },
  statusText: { fontFamily: fonts.semibold, fontSize: type.xs, color: colors.info },
  waCard: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    backgroundColor: colors.successBg,
    borderRadius: radius.md,
    padding: space.md,
    marginTop: space.md,
  },
  waText: { flex: 1, fontFamily: fonts.medium, fontSize: type.sm, color: colors.whatsappInk },
  actions: { paddingHorizontal: space.lg, gap: space.md },
});
