import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Schedule() {

  const schedules = [
    {
      day: "Monday",
      time: "09:00 AM",
      barangay: "Barangay 4",
      status: "Active",
    },
    {
      day: "Wednesday",
      time: "09:00 AM",
      barangay: "Barangay 4",
      status: "Active",
    },
    {
      day: "Friday",
      time: "09:00 AM",
      barangay: "Barangay 4",
      status: "Active",
    },
  ];

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}

      <View style={styles.sidebar}>

        <Text style={styles.logo}>Katok</Text>
        <Text style={styles.logo}>Kalinis</Text>

        <Text style={styles.menuLabel}>
          MANAGEMENT
        </Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.replace("/dashboard")}
        >
          <Ionicons
            name="grid-outline"
            size={19}
            color="#FFF"
          />

          <Text style={styles.menuText}>
            Dashboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.menuItem,
            styles.active,
          ]}
        >
          <Ionicons
            name="calendar-outline"
            size={19}
            color="#FFF"
          />

          <Text style={styles.menuText}>
            Schedule
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push("/reports")}
        >
          <Ionicons
            name="document-text-outline"
            size={19}
            color="#FFF"
          />

          <Text style={styles.menuText}>
            Reports
          </Text>
        </TouchableOpacity>

      </View>


      {/* CONTENT */}

      <ScrollView style={styles.content}>

        <View style={styles.header}>

          <View>

            <Text style={styles.title}>
              Collection Schedule
            </Text>

            <Text style={styles.subtitle}>
              Manage garbage collection schedules
            </Text>

          </View>

          <TouchableOpacity
            style={styles.addButton}
          >

            <Ionicons
              name="add"
              size={18}
              color="#FFF"
            />

            <Text style={styles.addText}>
              Add Schedule
            </Text>

          </TouchableOpacity>

        </View>


        {/* TABLE */}

        <View style={styles.table}>

          <View style={styles.tableHeader}>

            <Text style={styles.headerCell}>
              DAY
            </Text>

            <Text style={styles.headerCell}>
              TIME
            </Text>

            <Text style={styles.headerCell}>
              BARANGAY
            </Text>

            <Text style={styles.headerCell}>
              STATUS
            </Text>

          </View>


          {schedules.map((item, index) => (

            <View
              key={index}
              style={styles.row}
            >

              <Text style={styles.cell}>
                {item.day}
              </Text>

              <Text style={styles.cell}>
                {item.time}
              </Text>

              <Text style={styles.cell}>
                {item.barangay}
              </Text>

              <View style={styles.statusContainer}>

                <Text style={styles.status}>
                  {item.status}
                </Text>

              </View>

            </View>

          ))}

        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F5F7F4",
  },

  sidebar: {
    width: 235,
    backgroundColor: "#6BCB3C",
    padding: 25,
  },

  logo: {
    color: "#FFF",
    fontSize: 27,
    fontWeight: "900",
  },

  menuLabel: {
    color: "#E8FFD9",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 35,
    marginBottom: 10,
  },

  menuItem: {
    height: 45,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 7,
    marginBottom: 5,
  },

  active: {
    backgroundColor: "#4CAF50",
  },

  menuText: {
    color: "#FFF",
    marginLeft: 12,
    fontSize: 13,
    fontWeight: "600",
  },

  content: {
    flex: 1,
    padding: 32,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#333",
  },

  subtitle: {
    color: "#888",
    marginTop: 5,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 16,
    height: 42,
    borderRadius: 7,
  },

  addText: {
    color: "#FFF",
    fontWeight: "700",
    marginLeft: 7,
  },

  table: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    overflow: "hidden",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#EDF6E8",
    paddingVertical: 17,
  },

  headerCell: {
    flex: 1,
    paddingHorizontal: 20,
    fontSize: 11,
    fontWeight: "800",
    color: "#555",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingVertical: 18,
  },

  cell: {
    flex: 1,
    paddingHorizontal: 20,
    fontSize: 13,
    color: "#444",
  },

  statusContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },

  status: {
    alignSelf: "flex-start",
    backgroundColor: "#E6F6DF",
    color: "#4CAF50",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    fontSize: 11,
    fontWeight: "700",
  },

});