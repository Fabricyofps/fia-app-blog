import ButtonIcon from "@/components/ui/Button/ButtonIcon";
import Input from "@/components/ui/Input/Input";
import { useAuth } from "@/libs/stores/AuthStore";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

interface SearchFormData {
  query: string;
}

const fetchPostsApi = async (
  query: string,
  page: number,
  limit: number,
  token: string
): Promise<Post[]> => {
  const res = await fetch(
    `http://localhost:3010/posts/search?q=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Erro ao buscar posts");
  }

  const data = await res.json();
  return data as Post[];
};

const HomeScreen: React.FC = () => {
  const { token, isAuthenticated, role } = useAuth();
  const router = useRouter();
  const { control, watch } = useForm<SearchFormData>({
    defaultValues: { query: "" },
  });

  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const query = watch("query");
  const limit = 10;

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  const fetchPosts = useCallback(
    async (searchQuery: string, currentPage: number, isLoadMore = false) => {
      if (!token) return;

      try {
        if (isLoadMore) {
          setIsLoadingMore(true);
        } else {
          setIsLoading(true);
          setPosts([]);
          setPage(1);
        }

        const data = await fetchPostsApi(
          searchQuery,
          currentPage,
          limit,
          token
        );
        setPosts((prev) => (isLoadMore ? [...prev, ...data] : data));
        setHasNextPage(data.length === limit);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
        setPosts([]);
        setHasNextPage(false);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
        setRefreshing(false);
      }
    },
    [token]
  );

  const reloadPosts = useCallback(() => {
    fetchPosts(debouncedQuery, 1);
  }, [debouncedQuery, fetchPosts]);

  useFocusEffect(
    useCallback(() => {
      reloadPosts();
    }, [reloadPosts])
  );

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    fetchPosts(debouncedQuery, 1);
  }, [debouncedQuery, fetchPosts, isAuthenticated, router]);

  const loadMorePosts = () => {
    if (hasNextPage && !isLoadingMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPosts(debouncedQuery, nextPage, true);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts(debouncedQuery, 1);
  };

  const { setValue } = useForm<SearchFormData>({
    defaultValues: { query: "" },
  });
  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/post/${item._id}` as any)}
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.content}>
        {item.content.length > 200
          ? `${item.content.slice(0, 200)}...`
          : item.content}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.author}>Por {item.author}</Text>
        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (isLoading && posts.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  if (error && posts.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (posts.length === 0 && !isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>Nenhum post encontrado</Text>
        <Text style={styles.emptySubtitle}>Tente buscar por outro tema.</Text>
        <ButtonIcon
          name="refresh"
          onPress={() => {
            setValue("query", "");
            setDebouncedQuery("");
            fetchPosts("", 1);
          }}
          outline
          style={styles.resetButton}
        />
      </View>
    );
  }

  return (
    <View style={styles.parentContainer}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Controller
            control={control}
            name="query"
            render={({ field: { onChange, value } }) => (
              <Input
                control={control}
                name="query"
                label="Buscar posts..."
                type="text"
              />
            )}
          />

          <FlatList
            data={posts}
            keyExtractor={(item) => item._id}
            renderItem={renderPost}
            onEndReached={loadMorePosts}
            onEndReachedThreshold={0.5}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListFooterComponent={
              isLoadingMore ? (
                <ActivityIndicator size="small" color="#EC4899" />
              ) : null
            }
            contentContainerStyle={styles.list}
          />
        </View>
      </SafeAreaView>

      {role === "professor" && (
        <View style={styles.fabContainer}>
          <ButtonIcon
            name="add"
            size={15}
            onPress={() => router.push("/post/create")}
            style={styles.fabButton}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  author: {
    fontSize: 12,
    color: "#9ca3af",
  },
  date: {
    fontSize: 12,
    color: "#9ca3af",
  },
  error: {
    color: "#ef4444",
    fontSize: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6b7280",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#9ca3af",
  },
  parentContainer: {
    flex: 1,
    position: "relative",
  },
  fabContainer: {
    position: "absolute",
    bottom: 20,
    right: 20,
    zIndex: 10,
  },
  fabButton: {
    borderRadius: 50,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  resetButton: {
    padding: 100,
    marginTop: 100,
  },
});

export default HomeScreen;
