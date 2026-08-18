import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Vendors() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vendors</Text>
        <Text style={styles.subtitle}>
          Manage registered public market vendors.
        </Text>
      </View>

      <View style={styles.content}>
        <Vendor
          name="Juan Dela Cruz"
          market="Cogon Market"
          status="Compliant"
        />

        <Vendor
          name="Maria Santos"
          market="Carmen Market"
          status="Compliant"
        />

        <Vendor
          name="Pedro Garcia"
          market="Cogon Market"
          status="Needs Review"
        />
      </View>
    </ScrollView>
  );
}

function Vendor({
  name,
  market,
  status,
}: {
  name: string;
  market: string;
  status: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={23} color="#4CAF50" />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.market}>{market}</Text>
      </View>

      <Text
        style={[
          styles.status,
          status === "Compliant"
            ? styles.compliant
            : styles.review,
        ]}
      >
        {status}
      </Text>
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
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontWeight: "700",
    color: "#333",
    fontSize: 15,
  },

  market: {
    color: "#888",
    fontSize: 12,
    marginTop: 4,
  },

  status: {
    fontSize: 11,
    fontWeight: "700",
  },

  compliant: {
    color: "#4CAF50",
  },

  review: {
    color: "#D99000",
  },
});