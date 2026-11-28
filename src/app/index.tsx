import { ScrollView, StyleSheet, Text } from "react-native";
import { CategoryChip } from "@/components/category-chip";
import { SpotCard } from "@/components/spot-card";
import { CATEGORY_EMOJI, Category, SPOTS } from "@/data/spots";

const CATEGORY_PLURAL: Record<Category, string> = {
  sight: "sights",
  food: "food",
  park: "parks",
  museum: "museums",
  campus: "campuses",
  shop: "shops",
};

const CATEGORIES = Object.keys(CATEGORY_EMOJI) as Category[];

function countByCategory() {
  const counts: Partial<Record<Category, number>> = {};
  for (const spot of SPOTS) {
    counts[spot.category] = (counts[spot.category] ?? 0) + 1;
  }
  return counts;
}

export default function Index() {
  const counts = countByCategory();
  const summary = CATEGORIES.filter((category) => counts[category])
    .map((category) => {
      const count = counts[category] ?? 0;
      return `${count} ${count === 1 ? category : CATEGORY_PLURAL[category]}`;
    })
    .join(" · ");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>{SPOTS.length} places worth visiting</Text>
      <Text style={styles.summary}>{summary}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
      >
        {CATEGORIES.map((category) => (
          <CategoryChip key={category} category={category} />
        ))}
      </ScrollView>
      {SPOTS.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 16,
  },
  subtitle: {
    color: "#666",
  },
  summary: {
    marginTop: 4,
    marginBottom: 16,
    fontWeight: "600",
  },
  chips: {
    marginHorizontal: -16,
    marginBottom: 16,
  },
  chipsContent: {
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
});
