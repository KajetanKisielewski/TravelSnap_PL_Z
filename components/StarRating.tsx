import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleProp, View, ViewStyle } from "react-native";

export default function StarRating({
  rating,
  style,
}: {
  rating: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= rating ? "star" : "star-outline"}
          size={16}
          color={Colors.accent}
        />
      ))}
    </View>
  );
}
