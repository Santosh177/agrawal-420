import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, radius, type } from "@/theme";

type Variant = "primary" | "dark" | "whatsapp" | "outline";
type Size = "sm" | "md" | "lg";

interface Props {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

const BG: Record<Variant, string> = {
  primary: colors.yellow,
  dark: colors.brand,
  whatsapp: colors.whatsapp,
  outline: "transparent",
};
const FG: Record<Variant, string> = {
  primary: colors.brandInk,
  dark: colors.onBrand,
  whatsapp: colors.onBrand,
  outline: colors.brand,
};
const H: Record<Size, number> = { sm: 40, md: 48, lg: 56 };

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  disabled,
  loading,
  fullWidth = true,
}: Props) {
  const off = disabled || loading;
  return (
    <Pressable
      onPress={off ? undefined : onPress}
      disabled={off}
      style={({ pressed }) => [
        styles.base,
        {
          height: H[size],
          backgroundColor: BG[variant],
          borderWidth: variant === "outline" ? 1.5 : 0,
          borderColor: colors.borderStrong,
          alignSelf: fullWidth ? "stretch" : "flex-start",
          opacity: off ? 0.45 : pressed ? 0.9 : 1,
          transform: [{ scale: pressed && !off ? 0.99 : 1 }],
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={FG[variant]} />
      ) : (
        <View style={styles.row}>
          {icon && <Ionicons name={icon} size={size === "lg" ? 20 : 18} color={FG[variant]} />}
          <Text
            style={[
              styles.label,
              { color: FG[variant], fontSize: size === "lg" ? type.h4 : type.body },
            ]}
          >
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  label: { fontFamily: fonts.semibold, letterSpacing: 0.2 },
});
