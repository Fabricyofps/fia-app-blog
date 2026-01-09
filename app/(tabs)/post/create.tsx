import Button from "@/components/ui/Button/Button"; // Seu componente
import ButtonIcon from "@/components/ui/Button/ButtonIcon"; // Seu componente
import Input from "@/components/ui/Input/Input"; // Seu componente
import { useAuth } from "@/libs/stores/AuthStore"; // Sua store
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as yup from "yup";

interface CreateFormData {
  title: string;
  author: string;
  content: string;
}

const createSchema = yup.object({
  title: yup.string().required("Título é obrigatório"),
  author: yup.string().required("Autor é obrigatório"),
  content: yup
    .string()
    .required("Conteúdo é obrigatório")
    .min(10, "Conteúdo deve ter pelo menos 10 caracteres"),
});

const CreatePostScreen: React.FC = () => {
  const router = useRouter();
  const { token, role, isAuthenticated } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateFormData>({
    resolver: yupResolver(createSchema),
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || role !== "professor") {
      Alert.alert("Acesso Negado", "Apenas professores podem criar posts.");
      router.replace("/(tabs)");
      return;
    }
  }, [isAuthenticated, role, router]);

  const onSubmit = async (formData: CreateFormData) => {
    setIsSaving(true);

    try {
      const res = await fetch(`http://localhost:3010/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Erro ao criar post");
      }

      Alert.alert("Sucesso", "Post criado com sucesso!");
      reset();
      router.replace("/(tabs)");
    } catch (err: any) {
      Alert.alert("Erro", err.message || "Erro ao criar post");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <ButtonIcon
          name="arrow-back"
          onPress={() => router.back()}
          outline
          size={16}
          variant="secondary"
          style={styles.smallButton}
        />

        <View style={styles.header}>
          <Text style={styles.pageTitle}>Criar Post</Text>
          <Text style={styles.pageDescription}>
            Aqui você pode criar um novo post para seus alunos.
          </Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <Input
                control={control}
                name="title"
                label="Título"
                error={!!errors.title}
              />
            )}
          />
          {errors.title && (
            <Text style={styles.errorText}>{errors.title.message}</Text>
          )}

          <Controller
            control={control}
            name="author"
            render={({ field: { onChange, value } }) => (
              <Input
                control={control}
                name="author"
                label="Autor"
                error={!!errors.author}
              />
            )}
          />
          {errors.author && (
            <Text style={styles.errorText}>{errors.author.message}</Text>
          )}

          <Controller
            control={control}
            name="content"
            render={({ field: { onChange, value } }) => (
              <View style={styles.textAreaContainer}>
                <Text style={styles.label}>Conteúdo do Post</Text>
                <TextInput
                  style={[
                    styles.textArea,
                    errors.content && styles.errorBorder,
                  ]}
                  value={value}
                  onChangeText={onChange}
                  multiline
                  numberOfLines={10}
                  placeholder="Digite o conteúdo..."
                  textAlignVertical="top"
                />
              </View>
            )}
          />
          {errors.content && (
            <Text style={styles.errorText}>{errors.content.message}</Text>
          )}

          <Button
            label={isSaving ? "Salvando..." : "Criar Post"}
            onPress={handleSubmit(onSubmit)}
            disabled={isSaving}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 4,
  },
  pageDescription: {
    fontSize: 14,
    color: "#6b7280",
  },
  smallButton: {
    padding: 8,
    width: 40,
    height: 40,
    borderRadius: 6,
  },
  form: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  textAreaContainer: {
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  textArea: {
    height: 120,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    color: "black",
    textAlignVertical: "top",
  },
  errorBorder: {
    borderColor: "#F43F5E",
  },
  errorText: {
    color: "#F43F5E",
    fontSize: 14,
    marginTop: -5,
    marginBottom: 10,
  },
});

export default CreatePostScreen;
