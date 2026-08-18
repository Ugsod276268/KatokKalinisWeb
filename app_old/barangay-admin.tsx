import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function BarangayAdmin() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Barangay Admin</Text>
        <Text style={styles.subtitle}>
          Barangay administration management.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Ionicons
            name="business-outline"
            size={30}
            color="#4CAF50"
          />

          <View style={styles.info}>
            <Text style={styles.heading}>
              Barangay Management
            </Text>

            <Text style={styles.text}>
              Manage barangay information, schedules,
              reports, and sanitation records.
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
    padding: 22,
    flexDirection: "row",
  },

  info: {
    marginLeft: 15,
    flex: 1,
  },

  heading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#333",
  },

  text: {
    color: "#777",
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
});