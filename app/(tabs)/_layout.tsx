import { useAuth } from "@/libs/stores/AuthStore";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  const { user } = useAuth();

  const getScreenOptions = () => ({
    headerShown: false,
    tabBarActiveTintColor: "#EC4899",
    tabBarInactiveTintColor: "#6B7280",
  });

  const routesAluno = [
    {
      name: "index",
      options: {
        title: "Home",
        tabBarIcon: () => <Ionicons name="home" size={16} />,
      },
    },
    {
      name: "settings",
      options: {
        title: "Configurações",
        tabBarIcon: () => <Ionicons name="settings" size={16} />,
      },
    },
    {
      name: "users/create",
      options: {
        href: null,
      },
    },
    {
      name: "users/students",
      options: {
        href: null,
      },
    },
    {
      name: "users/professors",
      options: {
        href: null,
      },
    },
    {
      name: "post",
      options: {
        href: null,
      },
    },
  ];

  const routesProfessor = [
    {
      name: "index",
      options: {
        title: "Home",
        tabBarIcon: () => <Ionicons name="home" size={16} />,
      },
    },
    {
      name: "post",
      options: {
        href: null,
      },
    },
    {
      name: "users/create",
      options: {
        href: null,
      },
    },
    {
      name: "users/students",
      options: {
        title: "Estudantes",
        tabBarIcon: () => <Ionicons name="people-circle" size={16} />,
      },
    },
    {
      name: "users/professors",
      options: {
        title: "Professores",
        tabBarIcon: () => <Ionicons name="person-sharp" size={16} />,
      },
    },
    {
      name: "settings",
      options: {
        title: "Configurações",
        tabBarIcon: () => <Ionicons name="settings" size={16} />,
      },
    },
  ];

  // Seleciona qual array usar
  const routes = user?.role === "professor" ? routesProfessor : routesAluno;

  return (
    <Tabs screenOptions={getScreenOptions()}>
      {routes.map((route) => (
        <Tabs.Screen
          key={route.name}
          name={route.name}
          options={route.options}
        />
      ))}
    </Tabs>
  );
}
