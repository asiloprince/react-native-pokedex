import PokemonTypeTag from "@/components/pokemon-type-tags";
import StatsBar from "@/components/stats-bar";
import { TYPE_COLORS } from "@/constants/color";
import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PokemonDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pokemon, loading, error } = usePokemonDetail(Number(id));
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E63F34" />
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error ?? "Pokémon not found"}</Text>
      </View>
    );
  }

  const bgColor = TYPE_COLORS[pokemon.types[0]] ?? "#AAA";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Colored header section */}
        <View style={[styles.header, { backgroundColor: bgColor }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <Text style={styles.number}>
            #{String(pokemon.id).padStart(3, "0")}
          </Text>
          <Text style={styles.name}>{pokemon.name}</Text>
          <View style={styles.typesRow}>
            {pokemon.types.map((type) => (
              <PokemonTypeTag key={type} type={type} />
            ))}
          </View>
          {/* Large artwork — absolutely positioned, overlaps the white body below */}
          <Image source={{ uri: pokemon.imageUrl }} style={styles.artwork} />
        </View>

        {/* White card body with rounded top corners */}
        <View style={styles.body}>
          {/* Height / Weight / Base XP */}
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Height</Text>
              <Text style={styles.infoValue}>{pokemon.height / 10}m</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Weight</Text>
              <Text style={styles.infoValue}>{pokemon.weight / 10}kg</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Base XP</Text>
              <Text style={styles.infoValue}>{pokemon.baseExperience}</Text>
            </View>
          </View>

          {/* Abilities */}
          <Text style={styles.sectionTitle}>Abilities</Text>
          <View style={styles.abilitiesRow}>
            {pokemon.abilities.map((ability) => (
              <View
                key={ability}
                style={[styles.abilityTag, { borderColor: bgColor }]}
              >
                <Text style={[styles.abilityText, { color: bgColor }]}>
                  {ability}
                </Text>
              </View>
            ))}
          </View>

          {/* Stats */}
          <Text style={styles.sectionTitle}>Base Stats</Text>
          {pokemon.stats.map((stat) => (
            <StatsBar key={stat.name} name={stat.name} value={stat.value} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: { color: "#E63F34", fontSize: 16 },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 90, // extra space for the white card overlap below
  },
  backBtn: {
    marginBottom: 16,
    width: 36,
  },
  number: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontWeight: "700",
  },
  name: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    textTransform: "capitalize",
    marginTop: 2,
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: "row",
    gap: 6,
  },
  artwork: {
    width: 180,
    height: 180,
    position: "absolute",
    right: 16,
    bottom: -60, // hangs below the header into the white body — the visual "hook"
  },
  body: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24, // pulls the white card UP to overlap the header slightly
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 28,
  },
  infoItem: { alignItems: "center" },
  infoLabel: { fontSize: 12, color: "#999", marginBottom: 4 },
  infoValue: { fontSize: 16, fontWeight: "700", color: "#1A1A1A" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 12,
    marginTop: 8,
  },
  abilitiesRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  abilityTag: {
    borderWidth: 2,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  abilityText: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});

export default PokemonDetails;
