import { Pressable, StyleSheet, Text } from "react-native";
import { colors, fonts, radius, type } from "@/theme";

interface Props {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

/** Selectable pill — subcategory rail, filter toggles, sort options. */
export function Chip({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: active ? colors.brand : colors.surface,
          borderColor: active ? colors.brand : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: active ? colors.onBrand : colors.text },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  label: { fontFamily: fonts.medium, fontSize: type.sm },
});
