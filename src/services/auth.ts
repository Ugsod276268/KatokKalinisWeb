import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserRole =
  | "resident"
  | "vendor"
  | "driver"
  | "inspector"
  | "barangay_admin"
  | "contractor"
  | "employee"
  | "super_admin";

export type User = {
  id: number;
  name: string;
  email: string;
  roles: {
    name: UserRole;
  }[];
};

const USER_KEY = "katokkalinis_user";
const TOKEN_KEY = "katokkalinis_token";

/*
|--------------------------------------------------------------------------
| SAVE LOGIN
|--------------------------------------------------------------------------
*/

export async function saveLogin(
  token: string,
  user: User
) {
  await AsyncStorage.setItem(
    TOKEN_KEY,
    token
  );

  await AsyncStorage.setItem(
    USER_KEY,
    JSON.stringify(user)
  );
}

/*
|--------------------------------------------------------------------------
| GET CURRENT USER
|--------------------------------------------------------------------------
*/

export async function getCurrentUser(): Promise<User | null> {
  try {
    const userString =
      await AsyncStorage.getItem(USER_KEY);

    if (!userString) {
      return null;
    }

    return JSON.parse(userString);
  } catch (error) {
    console.error(
      "GET USER ERROR:",
      error
    );

    return null;
  }
}

/*
|--------------------------------------------------------------------------
| GET TOKEN
|--------------------------------------------------------------------------
*/

export async function getToken(): Promise<string | null> {
  return await AsyncStorage.getItem(
    TOKEN_KEY
  );
}

/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/

export async function logoutUser() {
  await AsyncStorage.removeItem(
    USER_KEY
  );

  await AsyncStorage.removeItem(
    TOKEN_KEY
  );
}