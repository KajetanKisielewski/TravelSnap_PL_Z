import TripCard from "@/components/TripCard";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text>TravelSnap</Text>
      <TripCard
        title="Wakacje w Grecji"
        destination="Ateny"
        date="2024-07"
        rating={4}
      />
      <TripCard
        title="Weekend w Zakopanem"
        destination="Zakopane"
        date="2024-01"
        rating={4}
      />
      <TripCard
        title="Erasmus w Barcelonie"
        destination="Barcelona"
        date="2023-09"
        rating={4}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F4F8" },
  heading: { fontSize: 28, fontWeight: "bold", padding: 16, marginTop: 48 },
  rating: { fontSize: 16, marginTop: 8, color: "#FFB86C" },
});
