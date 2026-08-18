import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://127.0.0.1:8000/api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert(
        "Login",
        "Please enter your email and password."
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        Alert.alert(
          "Login Failed",
          data.message || "Invalid email or password."
        );
        return;
      }

      console.log("LOGIN SUCCESS:", data);
      console.log("TOKEN:", data.token);
      console.log("USER:", data.user);

      const roles = data.user?.roles || [];

      const isAdmin =
        roles.some(
          (role: any) => role.name === "super_admin"
        ) ||
        roles.some(
          (role: any) => role.name === "barangay_admin"
        ) ||
        roles.some(
          (role: any) => role.name === "employee"
        );

      if (isAdmin) {
        // Temporary cast prevents Expo Router typed-route
        // error while your route types regenerate.
        router.replace("/dashboard" as any);
        return;
      }

      Alert.alert(
        "Login Successful",
        `Welcome, ${data.user?.name || "User"}!`
      );
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      Alert.alert(
        "Connection Error",
        "Cannot connect to the Laravel server. Make sure php artisan serve is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Katok</Text>
          <Text style={styles.logo}>Kalinis</Text>

          <Text style={styles.logoSubtitle}>
            ADMIN SYSTEM
          </Text>
        </View>

        {/* LOGIN CARD */}
        <View style={styles.card}>

          <Text style={styles.title}>
            Welcome Back
          </Text>

          <Text style={styles.subtitle}>
            Login to your KatokKalinis admin account
          </Text>

          {/* EMAIL */}
          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!loading}
          />

          {/* PASSWORD */}
          <Text style={styles.label}>
            Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />

          {/* FORGOT PASSWORD */}
          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() => {
              Alert.alert(
                "Forgot Password",
                "Password recovery will be available soon."
              );
            }}
            disabled={loading}
          >
            <Text style={styles.forgotText}>
              Forgot your password?
            </Text>
          </TouchableOpacity>

          {/* LOGIN */}
          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && styles.loginButtonDisabled,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>
                LOGIN
              </Text>
            )}
          </TouchableOpacity>

        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    minHeight: "100vh" as any,
    backgroundColor: "#6BCB3C",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    lineHeight: 43,
  },

  logoSubtitle: {
    color: "#E9FFE0",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 8,
  },

  card: {
    width: "100%",
    maxWidth: 450,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 30,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,

    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#333333",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: "#888888",
    marginBottom: 25,
  },

  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4CAF50",
    marginBottom: 7,
  },

  input: {
    height: 50,
    backgroundColor: "#EDF6E8",
    borderRadius: 10,
    paddingHorizontal: 15,
    color: "#333333",
    fontSize: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#DDEFD5",
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -5,
    marginBottom: 20,
  },

  forgotText: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "700",
  },

  loginButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },

  loginButtonDisabled: {
    opacity: 0.6,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});