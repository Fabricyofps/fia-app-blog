import ButtonIcon from "@/components/ui/Button/ButtonIcon";
import { useAuth } from "@/libs/stores/AuthStore";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface User {
  _id: string;
  email: string;
  role: string;
}

const ProfessorsScreen: React.FC = () => {
  const { token, role } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      const fetchUsers = async () => {
        try {
          setIsLoading(true);
          const response = await fetch(`http://localhost:3010/users`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!response.ok) throw new Error("Erro ao buscar usuários");
          const data = await response.json();

          const professores = data.filter(
            (user: User) => user.role === "professor"
          );

          setUsers(professores);
        } catch (error) {
        } finally {
          setIsLoading(false);
        }
      };

      fetchUsers();
    }, [token])
  );

  const handleDelete = (userId: string) => {
    Alert.alert("Deletar Usuário", "Tem certeza?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Deletar",
        style: "destructive",
        onPress: () => deleteUser(userId),
      },
    ]);
  };

  const deleteUser = async (userId: string) => {
    try {
      const response = await fetch(`http://localhost:3010/users/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Erro ao deletar");
      Alert.alert("Sucesso", "Usuário deletado!");
      setUsers((prev) => prev.filter((u) => u._id !== userId));
    } catch (error) {
      Alert.alert("Erro");
    }
  };

  const renderUser = ({ item }: { item: User }) => {
    if (item.role !== "professor") return null;

    return (
      <View style={styles.userCard}>
        <Text style={styles.userEmail}>{item.email}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => handleDelete(item._id)}>
            <Text style={styles.deleteText}>Deletar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Gerenciar Professores</Text>
          <ButtonIcon
            name="arrow-back"
            onPress={() => router.back()}
            outline
            size={16}
            variant="secondary"
            style={styles.smallButton}
          />
        </View>
        <FlatList
          data={users}
          keyExtractor={(item) => item._id}
          renderItem={renderUser}
          contentContainerStyle={styles.list}
        />
      </View>
      {role === "professor" && (
        <View style={styles.fabContainer}>
          <ButtonIcon
            name="add"
            size={15}
            onPress={() => router.push("/users/create")}
            style={styles.fabButton}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#1f2937" },
  smallButton: { padding: 8, width: 40, height: 40, borderRadius: 6 },
  list: { paddingBottom: 20 },
  userCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userEmail: { fontSize: 16, color: "#374151" },
  actions: { flexDirection: "row", gap: 10 },
  editText: { color: "#EC4899", fontWeight: "bold" },
  deleteText: { color: "#F43F5E", fontWeight: "bold" },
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
});

export default ProfessorsScreen;
