import { StyleSheet, Text } from "react-native";

interface RatingStarsProps {
  rating: number;
}
export default function RatingStars({ rating }: RatingStarsProps) {
  return (
    <Text style={styles.rating}>
      {"*".repeat(rating)}
      {"*".repeat(5 - rating)}
    </Text>
  );
}
const styles = StyleSheet.create({
  rating: { fontSize: 16, marginTop: 8, color: "#FFB86C" },
});
