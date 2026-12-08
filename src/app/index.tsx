import { CategoryChip } from "@/components/category-chip";
import { SpotCard } from "@/components/spot-card";
import { CATEGORY_EMOJI, Category, SPOTS } from "@/data/spots";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const CATEGORIES = Object.keys(CATEGORY_EMOJI) as Category[];

export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const query = search.trim().toLowerCase();
  const visibleSpots = SPOTS.filter(
    (spot) =>
      spot.name.toLowerCase().includes(query) &&
      (selectedCategory === null || spot.category === selectedCategory),
  );

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id],
    );
  }

  function toggleCategory(category: Category) {
    setSelectedCategory((current) => (current === category ? null : category));
  }

  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search spots…"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
      >
        {CATEGORIES.map((category) => (
          <CategoryChip
            key={category}
            category={category}
            isActive={selectedCategory === category}
            onPress={() => toggleCategory(category)}
          />
        ))}
      </ScrollView>
      <Text style={styles.subtitle}>
        {visibleSpots.length} spots · {favourites.length} favourites
      </Text>
      <FlatList
        data={visibleSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No spots match “{search}”.</Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  search: {
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "white",
    fontSize: 16,
  },
  chips: {
    flexGrow: 0,
    marginBottom: 8,
  },
  chipsContent: {
    gap: 8,
    paddingHorizontal: 16,
  },
  subtitle: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: "#666",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    marginTop: 32,
    textAlign: "center",
    color: "#666",
  },
});
