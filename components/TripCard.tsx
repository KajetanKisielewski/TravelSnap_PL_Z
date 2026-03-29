import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import RatingStars from "./RatingStars";

interface TripCardProps {
  title: string;
  destination: string;
  date: string;
  rating: number;
  onUsun?: () => void;
}

const TripCard = ({
  title,
  destination,
  date,
  rating,
  onUsun,
}: TripCardProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.destination}>{destination}</Text>
      <Text style={styles.date}>{date}</Text>
      <RatingStars rating={rating} />
      {onUsun && (
        <Pressable onPress={onUsun}>
          <Text style={{ color: "red", marginTop: 8 }}>Usuń</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  destination: {
    fontSize: 16,
    color: "#555",
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: "#888",
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    color: "#e94560",
  },
});

export default TripCard;
