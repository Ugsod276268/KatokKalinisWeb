import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Employee() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Employees</Text>
        <Text style={styles.subtitle}>
          Manage KatokKalinis employees.
        </Text>
      </View>

      <View style={styles.content}>
        <EmployeeCard
          name="Juan Dela Cruz"
          position="Sanitation Employee"
        />

        <EmployeeCard
          name="Maria Santos"
          position="Administrative Employee"
        />

        <EmployeeCard
          name="Pedro Garcia"
          position="Field Employee"
        />
      </View>
    </ScrollView>
  );
}

function EmployeeCard({
  name,
  position,
}: {
  name: string;
  position: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={22} color="#4CAF50" />
      </View>

      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.position}>{position}</Text>
      </View>
    </View>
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
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  name: {
    fontWeight: "700",
    color: "#333",
  },

  position: {
    color: "#888",
    fontSize: 12,
    marginTop: 4,
  },
});