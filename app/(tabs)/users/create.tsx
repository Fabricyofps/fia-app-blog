import ButtonIcon from "@/components/ui/Button/ButtonIcon";
import Input from "@/components/ui/Input/Input";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface FormData {
  email: string;
  password: string;
  role: string;
}

const CreateUserScreen: React.FC = () => {
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      email: "",
      password: "",
      role: "aluno",
    },
  });
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const bodyData = {
        ...data,
        role: selectedRole,
      };
      const res = await fetch("http://localhost:3010/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bodyData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Erro ao criar usuário");
      }

      Alert.alert("Sucesso", "Usuário criado com sucesso!");
      reset();
      router.back();
    } catch (err: any) {
      Alert.alert("Erro", err.message || "Erro ao criar usuário");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Criar Novo Usuário</Text>

        <Controller
          control={control}
          name="email"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <Input
              control={control}
              name="email"
              label="Email"
              type="email"
              required
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <Input
              control={control}
              name="password"
              label="Senha"
              type="password"
              required
            />
          )}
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

        <ButtonIcon
          name="save"
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
          style={styles.button}
        />

        {isLoading && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#EC4899" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    marginTop: 30,
  },
  loading: {
    marginTop: 20,
    alignItems: "center",
  },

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

export default CreateUserScreen;
