import StarRating from "@/components/StarRating";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface TripCardProps {
  title: string;
  destination: string;
  date: string;
  rating: number;
  onUsun: () => void;
}
export default function TripCard({
  title,
  destination,
  date,
  rating,
  onUsun,
}: TripCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="location" size={20} color="#E94560" />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.destination}>{destination}</Text>
        </View>
      </View>
      <View style={styles.dateRow}>
        <Ionicons name="calendar" size={14} color="#61DAFB" />
        <Text style={styles.dateText}>{date}</Text>
      </View>
      <StarRating style={styles.stars} rating={rating} />
      <Pressable style={styles.delete} onPress={() => onUsun()}>
        <Text>Usuń</Text>
      </Pressable>
    </View>
  );
}

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: "bold", color: Colors.textPrimary },
  destination: { color: Colors.textSecondary, fontSize: 13, marginTop: 4 },
  dateRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  dateText: { color: Colors.textSecondary, fontSize: 13, marginTop: 4 },
  delete: {
    backgroundColor: Colors.accent + "26",
    borderRadius: 12,
    padding: 6,
  },
  stars: { flexDirection: "row", gap: 2 },
});
