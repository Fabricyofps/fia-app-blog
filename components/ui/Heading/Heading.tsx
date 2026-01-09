import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface HeadingProps {
  title: string;
  subtitle?: string;
  center?: boolean;
}

const Heading: React.FC<HeadingProps> = ({ title, subtitle, center }) => {
  return (
    <View style={[styles.container, center && styles.center]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
  },
  center: {
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#374151",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "300",
    color: "#6B7280",
  },
});

export default Heading;
