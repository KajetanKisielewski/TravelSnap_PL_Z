import TripCard from "@/components/TripCard";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [rating, setRating] = useState(0);
  const [trips, setTrips] = useState<Trip[]>([]);

  const handleAddTrip = () => {
    if (!title.trim() || !destination.trim()) return;
    const newTrip: Trip = {
      id: Date.now().toString(),
      title,
      destination,
      date,
      rating,
    };

    setTrips([...trips, newTrip]);
    setTitle("");
    setDestination("");
    setDate("");
    setRating(0);
  };
  const handleUsun = (id: string) => {
    setTrips(trips.filter((trip) => trip.id !== id));
  };
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>TravelSnap</Text>

      <TextInput
        style={styles.input}
        placeholder="Tytul podrozy"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Destynacja"
        value={destination}
        onChangeText={setDestination}
      />
      <TextInput
        style={styles.input}
        placeholder="Data"
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Ocena (0-5)"
        value={rating.toString()}
        onChangeText={(text) => setRating(Number(text))}
        keyboardType="numeric"
      />
      <Pressable style={styles.addBtn} onPress={handleAddTrip}>
        <Text style={styles.addText}>Dodaj Podróż</Text>
      </Pressable>
      {trips.map((trip) => (
        <TripCard
          key={trip.id}
          title={trip.title}
          destination={trip.destination}
          date={trip.date}
          rating={trip.rating}
          onUsun={() => handleUsun(trip.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F0F4F8",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    marginTop: 48,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CED4DA",
    borderRadius: 8,
    backgroundColor: "#FFF",
    marginBottom: 8,
  },
  addBtn: {
    backgroundColor: "#61DAFB",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
    marginBottom: 16,
  },
  addText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0A1628",
  },
});
