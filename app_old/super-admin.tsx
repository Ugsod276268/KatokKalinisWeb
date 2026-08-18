import { Ionicons } from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function SuperAdmin() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Super Admin</Text>
        <Text style={styles.subtitle}>
          System administration.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.icon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={30}
              color="#4CAF50"
            />
          </View>

          <View style={styles.info}>
            <Text style={styles.heading}>
              System Administrator
            </Text>

            <Text style={styles.text}>
              Manage users, permissions, system settings,
              and administrative records.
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

  icon: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  heading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#333",
  },

  text: {
    color: "#777",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
});