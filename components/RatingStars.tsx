import React from "react";
import { Text } from "react-native";

interface RatingStarsProps {
  rating: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating }) => {
  const maxStars = 5;

  const stars = Array.from({ length: maxStars }, (_, index) =>
    index < rating ? "★" : "☆",
  ).join("");

  return <Text>{stars}</Text>;
};

export default RatingStars;
