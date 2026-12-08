import { CATEGORY_EMOJI, Spot } from "@/data/spots";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  spot: Spot;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  isHighlighted?: boolean;
}

export function SpotCard({
  spot,
  isFavourite,
  onToggleFavourite,
  isHighlighted = false,
}: Props) {
  return (
    <View style={[styles.card, isHighlighted && styles.highlighted]}>
      <Text style={styles.emoji}>{CATEGORY_EMOJI[spot.category]}</Text>
      <View style={styles.text}>
        <Text style={styles.name}>{spot.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {spot.description}
        </Text>
      </View>
      <Pressable
        onPress={onToggleFavourite}
        hitSlop={12}
        accessibilityLabel="Toggle favourite"
      >
        <Text style={styles.heart}>{isFavourite ? "♥" : "♡"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "white",
  },
  highlighted: {
    borderWidth: 2,
    borderColor: "#f4a261",
  },
  emoji: {
    fontSize: 32,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  description: {
    marginTop: 2,
    color: "#666",
  },
  heart: {
    fontSize: 26,
    color: "#d0342c",
  },
});
