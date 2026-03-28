import TripCard from "@/components/TripCard";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TravelSnap</Text>
      <Text style={styles.subtitle}>
        Twoje podróże, Twoje wspomnienia - wszystko w jednym miejscu!
      </Text>
      <Text style={styles.author}>Autor: Daniel Świątek</Text>
      <ScrollView>
        <TripCard
          title="Wedrówka po Tatrach"
          destination="Zakopane, Polska"
          date="12.05.2025"
          rating={5}
        />
        <TripCard
          title="Relaks na plazy"
          destination="Barcelona, Hiszpania"
          date="20.06.2025"
          rating={4}
        />
        <TripCard
          title="Miejskie zwiedzanie"
          destination="Berlin, Niemcy"
          date="05.07.2025"
          rating={5}
        />
        <TripCard
          title="Weekend nad jeziorem"
          destination="Mazury, Polska"
          date="15.08.2025"
          rating={5}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    top: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#e94560",
    marginBottom: 12,
  },
  author: {
    fontSize: 16,
    color: "#888",
    fontStyle: "italic",
  },
});

export default HomeScreen;
