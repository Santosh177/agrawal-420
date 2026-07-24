import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, type } from "@/theme";

interface Props {
  rating: number;
  reviews?: number;
  compact?: boolean; // single star + number (for cards)
}

export function Stars({ rating, reviews, compact }: Props) {
  if (compact) {
    return (
      <View style={styles.pill}>
        <Ionicons name="star" size={11} color={colors.success} />
        <Text style={styles.pillText}>{rating.toFixed(1)}</Text>
      </View>
    );
  }
  return (
    <View style={styles.row}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Ionicons
          key={i}
          name={rating >= i + 1 ? "star" : rating >= i + 0.5 ? "star-half" : "star-outline"}
          size={15}
          color={colors.star}
        />
      ))}
      {reviews !== undefined && (
        <Text style={styles.reviews}>
          {rating.toFixed(1)} · {reviews} reviews
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 2 },
  reviews: { marginLeft: 6, color: colors.textMuted, fontFamily: fonts.medium, fontSize: type.sm },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    backgroundColor: colors.successBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  pillText: { color: colors.success, fontFamily: fonts.semibold, fontSize: 11 },
});
