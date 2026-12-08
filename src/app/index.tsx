import { CategoryChip } from "@/components/category-chip";
import { SpotCard } from "@/components/spot-card";
import { CATEGORY_EMOJI, Category, SPOTS, Spot } from "@/data/spots";
import { useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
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
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sortAscending, setSortAscending] = useState(true);
  const [surpriseId, setSurpriseId] = useState<string | null>(null);
  const listRef = useRef<FlatList<Spot>>(null);

  const query = search.trim().toLowerCase();
  const visibleSpots = SPOTS.filter(
    (spot) =>
      spot.name.toLowerCase().includes(query) &&
      (selectedCategory === null || spot.category === selectedCategory) &&
      (!onlyFavourites || favourites.includes(spot.id)),
  );
  const sortedSpots = [...visibleSpots].sort((a, b) =>
    sortAscending
      ? a.name.localeCompare(b.name, "pl")
      : b.name.localeCompare(a.name, "pl"),
  );

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id],
    );
  }

  function toggleCategory(category: Category) {
    setSelectedCategory((current) => (current === category ? null : category));
  }

  function surpriseMe() {
    if (sortedSpots.length === 0) {
      return;
    }
    const index = Math.floor(Math.random() * sortedSpots.length);
    setSurpriseId(sortedSpots[index].id);
    listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
  }

  function getEmptyMessage() {
    if (onlyFavourites && favourites.length === 0) {
      return "No favourites yet. Tap ♡ on a spot to add it.";
    }
    if (query !== "") {
      return onlyFavourites
        ? `No favourites match “${search.trim()}”.`
        : `No spots match “${search.trim()}”.`;
    }
    return onlyFavourites
      ? "No favourites in this category."
      : "No spots in this category.";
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
      <View style={styles.controls}>
        <Text style={styles.switchLabel}>Only favourites</Text>
        <Switch value={onlyFavourites} onValueChange={setOnlyFavourites} />
        <Pressable
          style={styles.button}
          onPress={() => setSortAscending((current) => !current)}
        >
          <Text style={styles.buttonText}>
            {sortAscending ? "A → Z" : "Z → A"}
          </Text>
        </Pressable>
      </View>
      <View style={styles.controls}>
        <Text style={styles.subtitle}>
          {visibleSpots.length} spots · {favourites.length} favourites
        </Text>
        <Pressable style={styles.button} onPress={surpriseMe}>
          <Text style={styles.buttonText}>🎲 Surprise me</Text>
        </Pressable>
      </View>
      <FlatList
        ref={listRef}
        data={sortedSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            isHighlighted={item.id === surpriseId}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>{getEmptyMessage()}</Text>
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
    flexShrink: 0,
    marginBottom: 8,
  },
  chipsContent: {
    gap: 8,
    paddingHorizontal: 16,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  switchLabel: {
    fontSize: 15,
  },
  button: {
    marginLeft: "auto",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#264653",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  subtitle: {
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
