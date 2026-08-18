import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
          password: password,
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
      console.log("USER:", data.user);
      console.log("TOKEN:", data.token);

      const user = data.user;

      if (!user) {
        Alert.alert(
          "Login Error",
          "User information was not returned by the server."
        );
        return;
      }

      const roles = user.roles || [];

      const roleNames = roles.map(
        (role: any) => role.name
      );

      console.log("ROLES:", roleNames);

      /*
      |--------------------------------------------------------------------------
      | SUPER ADMIN
      |--------------------------------------------------------------------------
      */

      if (roleNames.includes("super_admin")) {
        router.replace({
          pathname: "/dashboard",
          params: {
            role: "super_admin",
            name: user.name,
          },
        } as any);

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | ADMIN
      |--------------------------------------------------------------------------
      */

      if (roleNames.includes("admin")) {
        router.replace({
          pathname: "/dashboard",
          params: {
            role: "admin",
            name: user.name,
          },
        } as any);

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | OTHER USERS
      |--------------------------------------------------------------------------
      */

      Alert.alert(
        "Login Successful",
        `Welcome, ${user.name}! Your account role is ${roleNames.join(
          ", "
        ) || "not assigned"}.`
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
    <View style={styles.container}>
      <View style={styles.loginBox}>

        {/* LOGO */}

        <Text style={styles.logo}>
          KatokKalinis
        </Text>

        <Text style={styles.logoSub}>
          ADMIN SYSTEM
        </Text>

        {/* TITLE */}

        <Text style={styles.title}>
          Welcome Back
        </Text>

        <Text style={styles.subtitle}>
          Login to your administrator account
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
          autoCorrect={false}
          keyboardType="email-address"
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
          autoCapitalize="none"
        />

        {/* LOGIN BUTTON */}

        <TouchableOpacity
          style={[
            styles.loginButton,
            loading && styles.loginButtonDisabled,
          ]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator
              color="#FFFFFF"
              size="small"
            />
          ) : (
            <Text style={styles.loginText}>
              LOGIN
            </Text>
          )}
        </TouchableOpacity>

        {/* ACCOUNT INFORMATION */}

        <Text style={styles.infoText}>
          Administrator accounts are created by the system administrator.
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDF6E8",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  loginBox: {
    width: "100%",
    maxWidth: 450,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 32,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },

  logo: {
    textAlign: "center",
    color: "#4CAF50",
    fontSize: 34,
    fontWeight: "900",
  },

  logoSub: {
    textAlign: "center",
    color: "#888888",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 3,
  },

  title: {
    textAlign: "center",
    color: "#333333",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 35,
  },

  subtitle: {
    textAlign: "center",
    color: "#888888",
    fontSize: 13,
    marginTop: 6,
    marginBottom: 28,
  },

  label: {
    color: "#444444",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 7,
  },

  input: {
    width: "100%",
    height: 52,
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#333333",
    marginBottom: 18,
  },

  loginButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#4CAF50",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  loginButtonDisabled: {
    opacity: 0.7,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  infoText: {
    textAlign: "center",
    color: "#999999",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 22,
  },
});

