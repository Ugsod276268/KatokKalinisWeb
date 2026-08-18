
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { router } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

export default function Dashboard() {
  const { width } = useWindowDimensions();

  const isMobile = width < 700;
  const isTablet = width >= 700 && width < 1000;

  /*
  |--------------------------------------------------------------------------
  | NAVIGATION
  |--------------------------------------------------------------------------
  |
  | The "as any" is used because Expo Router typed routes currently does
  | not recognize the pages in this project yet.
  |
  */

  const goTo = (path: string) => {
    router.push(path as any);
  };

  const logout = () => {
    router.replace("/login" as any);
  };

  return (
    <View style={styles.container}>

      {/* ============================================================
          SIDEBAR
      ============================================================ */}

      {!isMobile && (
        <View
          style={[
            styles.sidebar,
            isTablet && styles.sidebarTablet,
          ]}
        >

          {/* LOGO */}

          <View style={styles.logoContainer}>

            <Text style={styles.logo}>
              Katok
            </Text>

            <Text style={styles.logo}>
              Kalinis
            </Text>

            <Text style={styles.logoSub}>
              ADMIN SYSTEM
            </Text>

          </View>

          {/* MAIN MENU */}

          <Text style={styles.sectionLabel}>
            MAIN MENU
          </Text>

          <SidebarItem
            icon="grid-outline"
            text="Dashboard"
            active
          />

          <SidebarItem
            icon="calendar-outline"
            text="Schedule"
            onPress={() => goTo("/schedule")}
          />

          <SidebarItem
            icon="document-text-outline"
            text="Reports"
            onPress={() => goTo("/reports")}
          />

          {/* MANAGEMENT */}

          <Text style={styles.sectionLabel}>
            MANAGEMENT
          </Text>

          <SidebarItem
            icon="storefront-outline"
            text="Vendors"
            onPress={() => goTo("/vendors")}
          />

          <SidebarItem
            icon="business-outline"
            text="Contractor"
            onPress={() => goTo("/contractor")}
          />

          <SidebarItem
            icon="people-outline"
            text="Employee"
            onPress={() => goTo("/employee")}
          />

          <SidebarItem
            icon="car-outline"
            text="Monitor Truck"
            onPress={() => goTo("/monitor-truck")}
          />

          {/* BOTTOM */}

          <View style={styles.bottom}>

            <SidebarItem
              icon="settings-outline"
              text="Settings"
            />

            <SidebarItem
              icon="log-out-outline"
              text="Logout"
              onPress={logout}
            />

          </View>

        </View>
      )}

      {/* ============================================================
          MAIN CONTENT
      ============================================================ */}

      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.contentContainer,
          isMobile && styles.contentContainerMobile,
        ]}
        showsVerticalScrollIndicator={false}
      >

        {/* ============================================================
            MOBILE HEADER
        ============================================================ */}

        {isMobile && (
          <View style={styles.mobileHeader}>

            <View>

              <Text style={styles.mobileLogo}>
                KatokKalinis
              </Text>

              <Text style={styles.mobileLogoSub}>
                ADMIN SYSTEM
              </Text>

            </View>

            <TouchableOpacity
              style={styles.mobileMenuButton}
            >

              <Ionicons
                name="menu"
                size={24}
                color="#4CAF50"
              />

            </TouchableOpacity>

          </View>
        )}

        {/* ============================================================
            TOP BAR
        ============================================================ */}

        <View
          style={[
            styles.topBar,
            isMobile && styles.topBarMobile,
          ]}
        >

          <View style={styles.titleContainer}>

            <Text
              style={[
                styles.pageTitle,
                isMobile && styles.pageTitleMobile,
              ]}
            >
              Dashboard
            </Text>

            <Text style={styles.pageSubtitle}>
              Welcome to KatokKalinis Administration
            </Text>

          </View>

          <View
            style={[
              styles.profile,
              isMobile && styles.profileMobile,
            ]}
          >

            <View style={styles.avatar}>

              <Ionicons
                name="person"
                size={20}
                color="#4CAF50"
              />

            </View>

            {!isMobile && (
              <View>

                <Text style={styles.profileName}>
                  Administrator
                </Text>

                <Text style={styles.profileRole}>
                  Super Admin
                </Text>

              </View>
            )}

          </View>

        </View>

        {/* ============================================================
            DASHBOARD CARDS
        ============================================================ */}

        <View
          style={[
            styles.cards,
            isMobile && styles.cardsMobile,
            isTablet && styles.cardsTablet,
          ]}
        >

          <DashboardCard
            icon="people-outline"
            title="Employees"
            value="120"
            isMobile={isMobile}
          />

          <DashboardCard
            icon="storefront-outline"
            title="Vendors"
            value="245"
            isMobile={isMobile}
          />

          <DashboardCard
            icon="car-outline"
            title="Garbage Trucks"
            value="18"
            isMobile={isMobile}
          />

          <DashboardCard
            icon="document-text-outline"
            title="Reports"
            value="32"
            isMobile={isMobile}
          />

        </View>

        {/* ============================================================
            LOWER CONTENT
        ============================================================ */}

        <View
          style={[
            styles.row,
            isMobile && styles.rowMobile,
          ]}
        >

          {/* COLLECTION OVERVIEW */}

          <View
            style={[
              styles.largeCard,
              isMobile && styles.largeCardMobile,
            ]}
          >

            <Text style={styles.cardHeading}>
              Collection Overview
            </Text>

            <View style={styles.overview}>

              <Text
                style={[
                  styles.percent,
                  isMobile && styles.percentMobile,
                ]}
              >
                85%
              </Text>

              <Text style={styles.overviewText}>
                Collection Compliance
              </Text>

            </View>

          </View>

          {/* RECENT ACTIVITY */}

          <View
            style={[
              styles.largeCard,
              isMobile && styles.largeCardMobile,
            ]}
          >

            <Text style={styles.cardHeading}>
              Recent Activity
            </Text>

            <Activity
              text="New report submitted"
              time="10 minutes ago"
            />

            <Activity
              text="Truck schedule updated"
              time="30 minutes ago"
            />

            <Activity
              text="Vendor record updated"
              time="1 hour ago"
            />

          </View>

        </View>

      </ScrollView>

    </View>
  );
}


/* ================================================================
   SIDEBAR ITEM
================================================================ */

function SidebarItem({
  icon,
  text,
  active,
  onPress,
}: {
  icon: any;
  text: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.sidebarItem,
        active && styles.activeItem,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >

      <Ionicons
        name={icon}
        size={19}
        color="#FFFFFF"
      />

      <Text style={styles.sidebarText}>
        {text}
      </Text>

    </TouchableOpacity>
  );
}


/* ================================================================
   DASHBOARD CARD
================================================================ */

function DashboardCard({
  icon,
  title,
  value,
  isMobile,
}: {
  icon: any;
  title: string;
  value: string;
  isMobile: boolean;
}) {
  return (
    <View
      style={[
        styles.dashboardCard,
        isMobile && styles.dashboardCardMobile,
      ]}
    >

      <View style={styles.cardIcon}>

        <Ionicons
          name={icon}
          size={23}
          color="#4CAF50"
        />

      </View>

      <Text
        style={[
          styles.cardValue,
          isMobile && styles.cardValueMobile,
        ]}
      >
        {value}
      </Text>

      <Text style={styles.cardTitle}>
        {title}
      </Text>

    </View>
  );
}


/* ================================================================
   ACTIVITY
================================================================ */

function Activity({
  text,
  time,
}: {
  text: string;
  time: string;
}) {
  return (
    <View style={styles.activity}>

      <View style={styles.activityDot} />

      <View style={styles.activityContent}>

        <Text style={styles.activityText}>
          {text}
        </Text>

        <Text style={styles.activityTime}>
          {time}
        </Text>

      </View>

    </View>
  );
}


/* ================================================================
   STYLES
================================================================ */

const styles = StyleSheet.create({

  /* MAIN */

  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F5F7F4",
    minHeight: "100vh" as any,
  },


  /* SIDEBAR */

  sidebar: {
    width: 235,
    minHeight: "100%",
    backgroundColor: "#6BCB3C",
    paddingTop: 28,
    paddingHorizontal: 14,
  },

  sidebarTablet: {
    width: 210,
  },

  logoContainer: {
    paddingHorizontal: 12,
    marginBottom: 30,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
  },

  logoSub: {
    color: "#E9FFE0",
    fontSize: 9,
    fontWeight: "700",
    marginTop: 4,
  },

  sectionLabel: {
    color: "#E8FFD9",
    fontSize: 9,
    fontWeight: "800",
    marginLeft: 12,
    marginTop: 15,
    marginBottom: 7,
  },

  sidebarItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 43,
    paddingHorizontal: 12,
    borderRadius: 7,
    marginBottom: 3,
  },

  activeItem: {
    backgroundColor: "#4CAF50",
  },

  sidebarText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 12,
  },

  bottom: {
    marginTop: "auto",
    paddingBottom: 20,
  },


  /* CONTENT */

  content: {
    flex: 1,
  },

  contentContainer: {
    padding: 32,
    paddingBottom: 50,
  },

  contentContainerMobile: {
    padding: 18,
    paddingBottom: 40,
  },


  /* MOBILE HEADER */

  mobileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  mobileLogo: {
    color: "#4CAF50",
    fontSize: 23,
    fontWeight: "900",
  },

  mobileLogoSub: {
    color: "#888",
    fontSize: 8,
    fontWeight: "700",
    marginTop: 2,
  },

  mobileMenuButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },


  /* TOP BAR */

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  topBarMobile: {
    marginBottom: 20,
  },

  titleContainer: {
    flex: 1,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#333",
  },

  pageTitleMobile: {
    fontSize: 25,
  },

  pageSubtitle: {
    color: "#888",
    marginTop: 4,
    fontSize: 13,
  },

  profile: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileMobile: {
    marginLeft: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E5F5DF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  profileName: {
    fontWeight: "700",
    color: "#333",
    fontSize: 13,
  },

  profileRole: {
    color: "#888",
    fontSize: 11,
    marginTop: 2,
  },


  /* CARDS */

  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 22,
  },

  cardsMobile: {
    gap: 12,
  },

  cardsTablet: {
    gap: 12,
  },

  dashboardCard: {
    flex: 1,
    minWidth: 190,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 20,
    minHeight: 135,
  },

  dashboardCardMobile: {
    minWidth: "47%" as any,
    padding: 15,
    minHeight: 125,
  },

  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
  },

  cardValue: {
    color: "#333",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 13,
  },

  cardValueMobile: {
    fontSize: 24,
    marginTop: 10,
  },

  cardTitle: {
    color: "#888",
    fontSize: 12,
    marginTop: 3,
  },


  /* LOWER CARDS */

  row: {
    flexDirection: "row",
    gap: 18,
  },

  rowMobile: {
    flexDirection: "column",
    gap: 14,
  },

  largeCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 22,
    minHeight: 230,
  },

  largeCardMobile: {
    width: "100%" as any,
    minHeight: 200,
    padding: 18,
  },

  cardHeading: {
    color: "#333",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 18,
  },

  overview: {
    backgroundColor: "#EDF6E8",
    borderRadius: 9,
    padding: 25,
  },

  percent: {
    color: "#4CAF50",
    fontSize: 42,
    fontWeight: "900",
  },

  percentMobile: {
    fontSize: 36,
  },

  overviewText: {
    color: "#777",
    marginTop: 5,
  },


  /* ACTIVITY */

  activity: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
    marginTop: 5,
    marginRight: 10,
  },

  activityContent: {
    flex: 1,
  },

  activityText: {
    color: "#444",
    fontSize: 13,
  },

  activityTime: {
    color: "#999",
    fontSize: 10,
    marginTop: 3,
  },

});