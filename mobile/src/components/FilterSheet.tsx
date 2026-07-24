import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import {
  DISCOUNT_OPTIONS,
  EMPTY_FILTERS,
  RATING_OPTIONS,
  type Filters,
} from "@/features/catalog/filters";
import { colors, fonts, space, type } from "@/theme";

interface Props {
  visible: boolean;
  value: Filters;
  brands: string[]; // available brands from the current listing
  onClose: () => void;
  onApply: (f: Filters) => void;
}

export function FilterSheet({ visible, value, brands, onClose, onApply }: Props) {
  const [draft, setDraft] = useState<Filters>(value);

  useEffect(() => {
    if (visible) setDraft(value);
  }, [visible, value]);

  const toggleBrand = (b: string) =>
    setDraft((d) => ({
      ...d,
      brands: d.brands.includes(b) ? d.brands.filter((x) => x !== b) : [...d.brands, b],
    }));

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Filters"
      footer={
        <>
          <View style={{ flex: 1 }}>
            <Button label="Clear all" variant="outline" onPress={() => setDraft(EMPTY_FILTERS)} />
          </View>
          <View style={{ flex: 1.4 }}>
            <Button
              label="Apply filters"
              onPress={() => {
                onApply(draft);
                onClose();
              }}
            />
          </View>
        </>
      }
    >
      <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
        {brands.length > 0 && (
          <Group title="Brand">
            {brands.map((b) => (
              <Chip key={b} label={b} active={draft.brands.includes(b)} onPress={() => toggleBrand(b)} />
            ))}
          </Group>
        )}

        <Group title="Rating">
          {RATING_OPTIONS.map((r) => (
            <Chip
              key={r}
              label={`${r}★ & up`}
              active={draft.minRating === r}
              onPress={() => setDraft((d) => ({ ...d, minRating: d.minRating === r ? 0 : r }))}
            />
          ))}
        </Group>

        <Group title="Discount">
          {DISCOUNT_OPTIONS.map((d) => (
            <Chip
              key={d}
              label={`${d}%+ off`}
              active={draft.minDiscount === d}
              onPress={() => setDraft((s) => ({ ...s, minDiscount: s.minDiscount === d ? 0 : d }))}
            />
          ))}
        </Group>

        <Group title="Availability">
          <Chip
            label="In stock only"
            active={draft.inStockOnly}
            onPress={() => setDraft((d) => ({ ...d, inStockOnly: !d.inStockOnly }))}
          />
        </Group>
      </ScrollView>
    </BottomSheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: space.xl },
  groupTitle: { fontFamily: fonts.semibold, fontSize: type.h4, color: colors.brandInk, marginBottom: space.md },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
});
