import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <Ionicons name="airplane-outline" size={64} color={Colors.primary} />
      <Text style={styles.title}>Brak podróży</Text>
      <Text style={styles.subtitle}>Dodaj swoją pierwszą podróż!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  emptyState: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
