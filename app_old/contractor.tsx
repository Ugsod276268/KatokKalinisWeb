import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Contractor() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Contractor</Text>
        <Text style={styles.subtitle}>
          Manage waste management contractors.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.icon}>
            <Ionicons
              name="business-outline"
              size={28}
              color="#4CAF50"
            />
          </View>

          <View>
            <Text style={styles.name}>
              KatokKalinis Waste Services
            </Text>

            <Text style={styles.text}>
              Waste collection contractor
            </Text>

            <Text style={styles.active}>
              Active
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F4",
  },

  header: {
    backgroundColor: "#6BCB3C",
    paddingTop: 50,
    paddingHorizontal: 30,
    paddingBottom: 30,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    color: "#E9FFE0",
    marginTop: 5,
  },

  content: {
    padding: 25,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  text: {
    color: "#888",
    fontSize: 12,
    marginTop: 4,
  },

  active: {
    color: "#4CAF50",
    fontWeight: "700",
    marginTop: 6,
    fontSize: 12,
  },
});