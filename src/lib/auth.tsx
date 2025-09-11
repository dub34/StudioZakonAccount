import { createContext, createSignal, useContext, onMount, type ParentProps } from "solid-js";
import { getAuthToken, removeAuthToken, getUserData } from "./api";
import type { User } from "../types";

interface AuthContextType {
  user: () => User | null;
  isAuthenticated: () => boolean;
  isLoading: () => boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>();

export function AuthProvider(props: ParentProps) {
  const [user, setUser] = createSignal<User | null>(null);
  const [isLoading, setIsLoading] = createSignal(true);

  const isAuthenticated = () => !!user();

  const logout = () => {
    setUser(null);
    removeAuthToken();
  };

  onMount(async () => {
    console.log('AuthProvider mounted');
    const token = getAuthToken();
    if (token) {
      try {
        const userData = await getUserData();
        setUser(userData);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        removeAuthToken();
      }
    }
    setIsLoading(false);
  });

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    setUser,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {props.children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}