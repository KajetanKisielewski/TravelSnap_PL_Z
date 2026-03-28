import { ScrollView, StyleSheet } from "react-native";
import TripCard from "../components/TripCard";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <TripCard
        title="Wakacje w Rzymie"
        destination="Włochy"
        date="2025-06-12"
        rating={5}
      />

      <TripCard
        title="Weekend w Paryżu"
        destination="Francja"
        date="2025-04-20"
        rating={4}
      />

      <TripCard
        title="Tokio Trip"
        destination="Japonia"
        date="2025-09-01"
        rating={5}
      />

      <TripCard
        title="Berlin City Break"
        destination="Niemcy"
        date="2025-03-15"
        rating={3}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});
