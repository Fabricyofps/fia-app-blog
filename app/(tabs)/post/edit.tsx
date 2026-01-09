import Button from "@/components/ui/Button/Button";
import Input from "@/components/ui/Input/Input";
import { useAuth } from "@/libs/stores/AuthStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as yup from "yup";

interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

interface EditFormData {
  title: string;
  author: string;
  content: string;
}

const editSchema = yup.object({
  title: yup.string().required("Título é obrigatório"),
  author: yup.string().required("Autor é obrigatório"),
  content: yup
    .string()
    .required("Conteúdo é obrigatório")
    .min(10, "Conteúdo deve ter pelo menos 10 caracteres"),
});

const EditPostScreen: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { token, role, isAuthenticated } = useAuth();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EditFormData>({
    resolver: yupResolver(editSchema),
  });

  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || role !== "professor") {
      Alert.alert("Acesso Negado", "Apenas professores podem editar posts.");
      router.replace("/(tabs)");
      return;
    }

    const fetchPost = async () => {
      if (!id || !token) return;

      try {
        setIsLoading(true);
        const res = await fetch(`http://localhost:3010/posts/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error("Erro ao buscar post");
        }

        const data = await res.json();
        setPost(data);

        setValue("title", data.title);
        setValue("author", data.author);
        setValue("content", data.content);
      } catch (err: any) {
        Alert.alert("Erro", err.message || "Erro ao buscar post");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id, token, role, isAuthenticated, router, setValue]);

  const onSubmit = async (formData: EditFormData) => {
    if (!post) {
      Alert.alert("Erro", "Post não encontrado.");
      return;
    }

    setIsSaving(true);

    try {
      const res = await fetch(`http://localhost:3010/posts/${post._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Erro ao atualizar post");
      }

      Alert.alert("Sucesso", "Post atualizado com sucesso!");
      router.replace(`/post/${post._id}`);
    } catch (err: any) {
      Alert.alert("Erro", err.message || "Erro ao atualizar post");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  if (!post) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Post não encontrado.</Text>
        <Button label="Voltar" onPress={() => router.back()} outline />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Editar Post</Text>
          <Text style={styles.pageDescription}>
            Aqui você pode atualizar os detalhes de um post.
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
                <Text style={styles.label}>Conteúdo</Text>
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
          <View style={styles.formButtons}>
            <Button
              label={"Cancelar"}
              onPress={() => router.back()}
              outline
              variant="secondary"
            />
            <Button
              label={isSaving ? "Salvando..." : "Salvar alterações"}
              onPress={handleSubmit(onSubmit)}
              disabled={isSaving}
            />
          </View>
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  backButton: {
    marginBottom: 20,
    alignSelf: "flex-start",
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
  empty: {
    color: "#6b7280",
    fontSize: 16,
    marginBottom: 20,
  },
  formButtons: {
    padding: 10,
    gap: 20,
  },
});

export default EditPostScreen;
