import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { SORT_OPTIONS, type SortKey } from "@/features/catalog/filters";
import { colors, fonts, space, type } from "@/theme";

interface Props {
  visible: boolean;
  value: SortKey;
  onClose: () => void;
  onSelect: (key: SortKey) => void;
}

/** Sort sheet — selecting an option reorders the list and closes the sheet. */
export function SortSheet({ visible, value, onClose, onSelect }: Props) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Sort by">
      {SORT_OPTIONS.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            style={styles.row}
            onPress={() => {
              onSelect(o.key);
              onClose();
            }}
          >
            <View style={[styles.radio, { borderColor: on ? colors.brand : colors.borderStrong }]}>
              {on && <View style={styles.dot} />}
            </View>
            <Text style={[styles.label, { color: on ? colors.brandInk : colors.text, fontFamily: on ? fonts.semibold : fonts.body }]}>
              {o.label}
            </Text>
            {on && <Ionicons name="checkmark" size={18} color={colors.brand} style={{ marginLeft: "auto" }} />}
          </Pressable>
        );
      })}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: 13 },
  radio: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  dot: { width: 11, height: 11, borderRadius: 999, backgroundColor: colors.brand },
  label: { fontSize: type.body },
});
