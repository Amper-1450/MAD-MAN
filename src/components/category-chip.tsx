import { CATEGORY_EMOJI, Category } from "@/data/spots";
import { Pressable, StyleSheet, Text } from "react-native";

interface Props {
  category: Category;
  isActive: boolean;
  onPress: () => void;
}

export function CategoryChip({ category, isActive, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, isActive && styles.activeChip]}
    >
      <Text style={[styles.label, isActive && styles.activeLabel]}>
        {CATEGORY_EMOJI[category]} {category}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "white",
  },
  activeChip: {
    backgroundColor: "#264653",
  },
  label: {
    fontSize: 15,
  },
  activeLabel: {
    color: "white",
    fontWeight: "600",
  },
});
