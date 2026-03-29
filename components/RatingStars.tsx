import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface RatingStarsProps {
  rating: number;
}

const RatingStars = ({ rating }: RatingStarsProps) => {
  const maxStars = 5;

  const safeRating = Math.max(0, Math.min(rating, maxStars));

  const stars = "★".repeat(safeRating) + "☆".repeat(maxStars - safeRating);

  return (
    <View style={styles.container}>
      <Text style={styles.stars}>{stars}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  stars: {
    fontSize: 16,
    color: "#e94560",
  },
});

export default RatingStars;
