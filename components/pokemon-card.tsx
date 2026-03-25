import { TYPE_COLORS } from "@/constants/color";

import { PokemonListItem } from "@/types/pokemon";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import PokemonTypeTag from "./pokemon-type-tags";

type Props = {
  pokemon: PokemonListItem;
  onPress: () => void;
};

const PokemonCard = ({ pokemon, onPress }: Props) => {
  const bgColor = TYPE_COLORS[pokemon.types[0]] ?? "#AAA";
  return (
    <Pressable
      style={[styles.card, { backgroundColor: bgColor }]}
      onPress={onPress}
    >
      <Text style={styles.number}>#{String(pokemon.id).padStart(3, "0")}</Text>
      <Text style={styles.name}>{pokemon.name}</Text>

      <View style={styles.types}>
        {pokemon.types.map((type) => (
          <PokemonTypeTag key={type} type={type} />
        ))}
      </View>

      <Image source={{ uri: pokemon.imageUrl }} style={styles.image} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    padding: 12,
    overflow: "hidden",
    minHeight: 140,
  },
  number: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontWeight: "700",
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "capitalize",
    marginTop: 2,
    marginBottom: 6,
  },
  types: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  image: {
    width: 90,
    height: 90,
    position: "absolute",
    right: -4,
    bottom: -4,
  },
});

export default PokemonCard;
