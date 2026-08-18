import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Reports() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reports</Text>
        <Text style={styles.subtitle}>
          View and manage sanitation reports.
        </Text>
      </View>

      <View style={styles.content}>
        <ReportCard
          icon="document-text-outline"
          title="Collection Reports"
          description="View garbage collection reports."
          value="32"
        />

        <ReportCard
          icon="warning-outline"
          title="Complaint Reports"
          description="Review resident complaints and issues."
          value="12"
        />

        <ReportCard
          icon="storefront-outline"
          title="Vendor Reports"
          description="Review vendor sanitation reports."
          value="24"
        />
      </View>
    </ScrollView>
  );
}

function ReportCard({
  icon,
  title,
  description,
  value,
}: {
  icon: any;
  title: string;
  description: string;
  value: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={25} color="#4CAF50" />
      </View>

      <View style={styles.info}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Text style={styles.value}>{value}</Text>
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
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    color: "#E9FFE0",
    marginTop: 5,
    fontSize: 13,
  },

  content: {
    padding: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  description: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },

  value: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4CAF50",
  },
});