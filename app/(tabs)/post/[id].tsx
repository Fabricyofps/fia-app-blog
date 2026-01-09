import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/libs/stores/AuthStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

const PostDetailScreen: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { token, role, isAuthenticated } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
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
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id, token, isAuthenticated, router]);

  const handleEdit = () => {
    router.push({ pathname: "/post/edit", params: { id } });
  };

  const handleDelete = () => {
    Alert.alert(
      "Excluir Post",
      `Tem certeza que deseja excluir "${post?.title}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const res = await fetch(`http://localhost:3010/posts/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
              });

              if (!res.ok) {
                throw new Error("Erro ao excluir post");
              }

              Alert.alert("Sucesso", "Post excluído com sucesso!");
              router.back();
            } catch (err: any) {
              Alert.alert("Erro", err.message || "Falha ao excluir");
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Button label="Voltar" onPress={() => router.back()} outline />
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Detalhes do Post</Text>
        <Text style={styles.pageDescription}>
          Aqui você pode visualizar os detalhes de um post, editar, ou até mesmo
          excluir.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{post.title}</Text>
        <View style={styles.meta}>
          <Text style={styles.author}>Por {post.author}</Text>
          <Text style={styles.date}>
            {new Date(post.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <Text style={styles.contentText}>{post.content}</Text>

        {role === "professor" && (
          <View style={styles.actions}>
            <Button
              label="Editar"
              onPress={handleEdit}
              variant="secondary"
              outline
            />
            <Button label="Excluir" onPress={handleDelete} variant="primary" />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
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
  card: {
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  author: {
    fontSize: 14,
    color: "#9ca3af",
  },
  date: {
    fontSize: 14,
    color: "#9ca3af",
  },
  contentText: {
    fontSize: 16,
    color: "#374151",
    lineHeight: 24,
    marginBottom: 20,
  },
  actions: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  error: {
    color: "#ef4444",
    fontSize: 16,
    marginBottom: 20,
  },
  empty: {
    color: "#6b7280",
    fontSize: 16,
    marginBottom: 20,
  },
});

export default PostDetailScreen;
