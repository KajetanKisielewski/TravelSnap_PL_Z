import RatingStars from "@/components/RatingStars";
import { StyleSheet, Text, View } from "react-native";

interface TripCardProps {
  title: string;
  destination: string;
  date: string;
  rating: number;
}
export default function TripCard({
  title,
  destination,
  date,
  rating,
}: TripCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.destination}>{destination}</Text>
      <Text style={styles.date}>{date}</Text>
      <RatingStars rating={rating} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  destination: { fontSize: 14, color: "#61DAFB", marginTop: 4 },
  date: { fontSize: 12, color: "#8B95A5", marginTop: 4 },
});
