import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface RatingStarsProps {
  rating: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating }) => {
  const maxStars = 5;

  const stars = "★".repeat(rating) + "☆".repeat(maxStars - rating);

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
