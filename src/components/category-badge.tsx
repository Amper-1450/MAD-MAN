import { StyleSheet, Text, View } from "react-native";
import { Category } from "@/data/spots";

const CATEGORY_COLOR: Record<Category, string> = {
  sight: "#e76f51",
  food: "#f4a261",
  park: "#2a9d8f",
  museum: "#6d597a",
  campus: "#264653",
  shop: "#d6336c",
};

interface Props {
  category: Category;
}

export function CategoryBadge({ category }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: CATEGORY_COLOR[category] }]}>
      <Text style={styles.label}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
