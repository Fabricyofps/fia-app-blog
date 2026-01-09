import { useAuth } from "@/libs/stores/AuthStore";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Alert } from "react-native";

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { user, isExpired, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;

    const now = Date.now();
    const expTime = (user.exp || 0) * 1000;
    const remaining = expTime - now;

    if (remaining <= 0) {
      logout();
      Alert.alert(
        "Sessão Expirada",
        "Sua sessão expirou. Faça login novamente."
      );
      router.replace("/login");
      return;
    }

    const timeout = setTimeout(() => {
      logout();
      Alert.alert(
        "Sessão Expirada",
        "Sua sessão expirou. Faça login novamente."
      );
      router.replace("/login");
    }, remaining);

    return () => clearTimeout(timeout);
  }, [user, isExpired, logout, router]);

  return <>{children}</>;
};
