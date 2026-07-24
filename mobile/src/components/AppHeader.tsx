import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { CartIcon } from "@/components/CartIcon";
import { colors, fonts, radius, space, type } from "@/theme";

interface Props {
  /** "brand" = home (logo + location); "back" = inner pages (chevron + title). */
  variant?: "brand" | "back";
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  showCart?: boolean;
  /** Extra icon buttons rendered left of the cart (e.g. share, wishlist). */
  actions?: React.ReactNode;
}

export function AppHeader({
  variant = "back",
  title,
  subtitle,
  onBack,
  showCart = true,
  actions,
}: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + space.sm }]}>
      {variant === "brand" ? (
        <View style={styles.left}>
          <View style={styles.logo}>
            <Text style={styles.logoEmoji}>🍪</Text>
          </View>
          <Text style={styles.brand}>Chatpat</Text>
        </View>
      ) : (
        <View style={styles.left}>
          <Pressable
            onPress={onBack ?? (() => router.back())}
            hitSlop={8}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="chevron-back" size={24} color={colors.brandInk} />
          </Pressable>
          <View style={styles.titleBlock}>
            {title && (
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            )}
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
        </View>
      )}

      <View style={styles.right}>
        {actions}
        {showCart && <CartIcon />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
    backgroundColor: colors.bg,
  },
  left: { flexDirection: "row", alignItems: "center", gap: space.md, flex: 1 },
  right: { flexDirection: "row", alignItems: "center", gap: space.xs },
  logo: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  logoEmoji: { fontSize: 20 },
  brand: { fontFamily: fonts.displayHeavy, fontSize: type.h3, color: colors.brandInk },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  titleBlock: { flex: 1 },
  title: { fontFamily: fonts.display, fontSize: type.h2, color: colors.brandInk },
  subtitle: { fontFamily: fonts.medium, fontSize: type.xs, color: colors.textMuted },
});
