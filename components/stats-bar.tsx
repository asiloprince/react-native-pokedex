import { STAT_COLORS } from "@/constants/color";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface Props {
  name: string;
  value: number;
  maxValue?: number;
}

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "SPD",
};

const StatsBar = ({ name, value, maxValue = 255 }: Props) => {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withTiming((value / maxValue) * 100, { duration: 500 });
  }, [value, maxValue]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  const barColor = STAT_COLORS[name] ?? "#AAA";
  const label = STAT_LABELS[name] ?? name;

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, animatedStyle, { backgroundColor: barColor }]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  label: {
    width: 36,
    fontSize: 12,
    fontWeight: "700",
    color: "#999",
  },
  value: {
    width: 32,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "right",
    marginRight: 10,
    color: "#1A1A1A",
  },
  track: {
    flex: 1,
    height: 6,
    backgroundColor: "#EBEBEB",
    borderRadius: 3,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 3,
  },
});

export default StatsBar;
