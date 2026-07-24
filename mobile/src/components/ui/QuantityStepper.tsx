import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, radius, type } from "@/theme";

interface Props {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  tone?: "brand" | "light";
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = Infinity,
  size = "md",
  tone = "brand",
}: Props) {
  const dim = size === "sm" ? 30 : 38;
  const dark = tone === "brand";
  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: dark ? colors.brand : colors.yellowSoft,
          padding: 3,
        },
      ]}
    >
      <Step
        icon="remove"
        dim={dim}
        color={dark ? colors.onBrand : colors.brandInk}
        disabled={value <= min}
        onPress={() => onChange(Math.max(min, value - 1))}
      />
      <Text
        style={[
          styles.value,
          {
            color: dark ? colors.onBrand : colors.brandInk,
            fontSize: size === "sm" ? type.sm : type.body,
            minWidth: size === "sm" ? 22 : 28,
          },
        ]}
      >
        {value}
      </Text>
      <Step
        icon="add"
        dim={dim}
        color={dark ? colors.onBrand : colors.brandInk}
        disabled={value >= max}
        onPress={() => onChange(Math.min(max, value + 1))}
      />
    </View>
  );
}

function Step({
  icon,
  dim,
  color,
  disabled,
  onPress,
}: {
  icon: "add" | "remove";
  dim: number;
  color: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.step,
        { width: dim, height: dim, opacity: disabled ? 0.35 : pressed ? 0.7 : 1 },
      ]}
    >
      <Ionicons name={icon} size={dim * 0.5} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.pill,
    alignSelf: "flex-start",
  },
  step: { alignItems: "center", justifyContent: "center", borderRadius: radius.pill },
  value: { fontFamily: fonts.bold, textAlign: "center" },
});
