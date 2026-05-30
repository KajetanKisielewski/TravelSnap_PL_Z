import EmptyState from "@/components/EmptyState";
import ScreenHeader from "@/components/ScreenHeader";
import TripCard from "@/components/TripCard";
import { Colors } from "@/constants/Colors";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface Trip {
  id: string;
  title: string;
  destination: string;
  date: string;
  rating: number;
}

export default function HomeScreen() {
  const [title, setTitle] = useState("");
  const [destination, setDest] = useState("");
  const [date, setDate] = useState("");
  const [rating, setRating] = useState("");
  const [trips, setTrips] = useState<Trip[]>([]);

  const handleAddTrip = () => {
    if (!title.trim() || !destination.trim()) return;
    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) return;
    const newTrip: Trip = {
      id: Date.now().toString(),
      title: title.trim(),
      destination: destination.trim(),
      date: date.trim() || "Brak daty",
      rating: numRating,
    };
    setTrips([...trips, newTrip]);
    setTitle("");
    setDest("");
    setDate("");
    setRating("");
  };

  const handleUsun = (id: string) => {
    setTrips(trips.filter((trip) => trip.id !== id));
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      <ScreenHeader tripCount={trips.length} />
      <View style={{ backgroundColor: Colors.card }}>
        <Text style={{ fontSize: 20, color: Colors.textPrimary }}>
          Dodaj podróż
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Tytuł podróży..."
          placeholderTextColor={Colors.textSecondary}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Destynacja..."
          placeholderTextColor={Colors.textSecondary}
          value={destination}
          onChangeText={setDest}
        />

        <TextInput
          style={styles.input}
          placeholder="Data (e.g. 2024-07.)..."
          placeholderTextColor={Colors.textSecondary}
          value={date}
          onChangeText={setDate}
        />

        <TextInput
          style={styles.input}
          placeholder="Ocena (w zakresie 1-5)..."
          placeholderTextColor={Colors.textSecondary}
          value={rating}
          onChangeText={setRating}
          keyboardType="numeric"
        />

        <Pressable style={styles.addBtn} onPress={handleAddTrip}>
          <Text style={styles.addText}>+Dodaj podróż</Text>
        </Pressable>
      </View>
      {trips.length === 0 ? (
        <EmptyState />
      ) : (
        trips.map((trip) => (
          <TripCard
            key={trip.id}
            title={trip.title}
            destination={trip.destination}
            date={trip.date}
            rating={trip.rating}
            onUsun={() => handleUsun(trip.id)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.textPrimary,
    backgroundColor: Colors.inputBg,
    marginBottom: 8,
  },
  addBtn: {
    backgroundColor: Colors.accent,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
    marginBottom: 16,
  },
  addText: { fontSize: 16, fontWeight: "bold", color: Colors.textPrimary },
});
