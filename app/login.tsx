import Button from "@/components/ui/Button/Button";
import Input from "@/components/ui/Input/Input";
import { useAuth } from "@/libs/stores/AuthStore";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginScreen: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  React.useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, router]);

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3010/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
      });

      if (!response.ok) throw new Error("Credenciais inválidas");

      const result = await response.json();
      const { access_token } = result;

      login(access_token);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Erro", "Falha no login. Verifique suas credenciais.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>
        Bem-vindo, entre com seus dados para acessar o sistema!
      </Text>

      <View style={styles.form}>
        <Input
          control={control}
          name="email"
          label="Email"
          type="email"
          required
          error={!!errors.email}
        />
        <Input
          control={control}
          name="password"
          label="Senha"
          type="password"
          required
          error={!!errors.password}
        />
        <Button
          label={isLoading ? "Entrando..." : "Entrar"}
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
        />
      </View>

      <TouchableOpacity
        onPress={() => router.push("/register")}
        style={styles.toggleContainer}
      >
        <Text style={styles.toggleText}>
          Não possui conta? <Text style={styles.toggleLink}>Criar uma</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    gap: 20,
    backgroundColor: "#f9f9f9",
  },
  logo: { width: 200, height: 200 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1f2937" },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 20,
  },
  form: { width: "100%", gap: 15 },
  toggleContainer: { marginTop: 20 },
  toggleText: { fontSize: 14, color: "#6b7280" },
  toggleLink: { color: "#e11d48", fontWeight: "bold" },
});

export default LoginScreen;
