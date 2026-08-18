import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function MonitorTruck() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Monitor Trucks</Text>
        <Text style={styles.subtitle}>
          View garbage truck status and schedules.
        </Text>
      </View>

      <View style={styles.content}>
        <Truck
          truck="Truck 001"
          driver="Juan Dela Cruz"
          status="On Schedule"
        />

        <Truck
          truck="Truck 002"
          driver="Pedro Garcia"
          status="Available"
        />

        <Truck
          truck="Truck 003"
          driver="Mark Santos"
          status="Maintenance"
        />
      </View>
    </ScrollView>
  );
}

function Truck({
  truck,
  driver,
  status,
}: {
  truck: string;
  driver: string;
  status: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Ionicons
          name="car-outline"
          size={27}
          color="#4CAF50"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.truck}>{truck}</Text>

        <Text style={styles.driver}>
          Driver: {driver}
        </Text>

        <Text style={styles.status}>
          {status}
        </Text>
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
    padding: 20,
    marginBottom: 14,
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
  },

  info: {
    marginLeft: 15,
  },

  truck: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  driver: {
    color: "#888",
    fontSize: 12,
    marginTop: 4,
  },

  status: {
    color: "#4CAF50",
    fontWeight: "700",
    fontSize: 12,
    marginTop: 5,
  },
});