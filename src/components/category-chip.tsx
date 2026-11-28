import { StyleSheet, Text, View } from "react-native";
import { CATEGORY_EMOJI, Category } from "@/data/spots";

interface Props {
  category: Category;
}

export function CategoryChip({ category }: Props) {
  return (
    <View style={styles.chip}>
      <Text style={styles.label}>
        {CATEGORY_EMOJI[category]} {category}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "white",
    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
  },
  label: {
    fontSize: 15,
  },
});
