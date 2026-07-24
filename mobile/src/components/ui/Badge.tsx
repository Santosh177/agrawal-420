import { StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, type } from "@/theme";

interface Props {
  label: string;
  bg?: string;
  fg?: string;
  small?: boolean;
}

/** Small pill used for discounts, "Bestseller", "Out of stock", etc. */
export function Badge({ label, bg = colors.info, fg = colors.onBrand, small }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: bg, paddingVertical: small ? 2 : 4 }]}>
      <Text style={[styles.text, { color: fg, fontSize: small ? 9 : type.xs }]}>{label}</Text>
    </View>
  );
}

/** Round count badge for the cart icon. */
export function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <View style={styles.count}>
      <Text style={styles.countText}>{count > 99 ? "99+" : count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    borderRadius: radius.xs,
  },
  text: { fontFamily: fonts.bold, letterSpacing: 0.3 },
  count: {
    position: "absolute",
    top: -4,
    right: -6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 999,
    backgroundColor: colors.yellow,
    borderWidth: 1.5,
    borderColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: {
    color: colors.brandInk,
    fontFamily: fonts.bold,
    fontSize: 10,
  },
});
