import { TYPE_COLORS } from "@/constants/color";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  type: string;
}

const PokemonTypeTag = ({ type }: Props) => {
  const bgColor = TYPE_COLORS[type] ?? "#AAA"; // fallback to grey if unknown type

  return (
    <View style={[styles.tag, { backgroundColor: bgColor }]}>
      <Text style={styles.text}>{type}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 4,
  },
  text: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});

export default PokemonTypeTag;
