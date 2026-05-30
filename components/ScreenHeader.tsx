import { Colors } from "@/constants/Colors";
import { StyleSheet, Text, View } from "react-native";

interface ScreenHeaderProps {
  tripCount: number;
}
export default function ScreenHeader({ tripCount }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.appName}>TravelSnap</Text>
        <Text style={styles.subtitle}>Twój dziennik podróży</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{tripCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.background,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },

  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.accent,
  },
  badgeText: {
    fontSize: 18,
    color: Colors.textPrimary,
  },
});
