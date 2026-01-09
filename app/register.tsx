import Button from "@/components/ui/Button/Button";
import Input from "@/components/ui/Input/Input";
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

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

const RegisterScreen: React.FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    if (data.password !== data.confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem!");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3010/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          role: selectedRole,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao criar conta");
      }

      Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
      router.replace("/login"); // Volta para login
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Erro no cadastro"
      );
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

      <Text style={styles.title}>Cadastro</Text>
      <Text style={styles.subtitle}>
        Crie sua conta para acessar o sistema!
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
        <Input
          control={control}
          name="confirmPassword"
          label="Confirme a Senha"
          type="password"
          required
          error={!!errors.confirmPassword}
        />
        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Tipo de Usuário</Text>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => {
              Alert.alert("Selecione o Tipo", "", [
                { text: "Cancelar", style: "cancel" },
                { text: "Aluno", onPress: () => setSelectedRole("aluno") },
                {
                  text: "Professor",
                  onPress: () => setSelectedRole("professor"),
                },
              ]);
            }}
          >
            <Text style={styles.pickerText}>
              {selectedRole
                ? selectedRole === "aluno"
                  ? "Aluno"
                  : "Professor"
                : "Selecione..."}
            </Text>
          </TouchableOpacity>
          {!selectedRole && (
            <Text style={styles.errorText}>Tipo de usuário é obrigatório</Text>
          )}
        </View>

        <Button
          label={isLoading ? "Cadastrando..." : "Cadastrar"}
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
        />
      </View>

      <TouchableOpacity
        onPress={() => router.push("/login")}
        style={styles.toggleContainer}
      >
        <Text style={styles.toggleText}>
          Já possui conta? <Text style={styles.toggleLink}>Faça login</Text>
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
  logo: { width: 200, height: 200, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1f2937" },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 20,
  },
  form: { width: "100%", gap: 15 },
  pickerContainer: { marginVertical: 8 },
  label: { fontSize: 14, color: "#374151", marginBottom: 4 },
  pickerButton: {
    height: 50,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  pickerText: { fontSize: 16, color: "#374151" },
  errorText: { color: "#F43F5E", fontSize: 14, marginTop: -5 },
  toggleContainer: { marginTop: 20 },
  toggleText: { fontSize: 14, color: "#6b7280" },
  toggleLink: { color: "#F43F5E", fontWeight: "bold" },
});

export default RegisterScreen;
