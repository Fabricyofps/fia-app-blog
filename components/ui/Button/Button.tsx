import React from "react";
import { IconType } from "react-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  outline?: boolean;
  small?: boolean;
  icon?: IconType;
  iconPosition?: "left" | "right";
  variant?: "primary" | "secondary";
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled,
  outline,
  small,
  icon: Icon,
  iconPosition = "left",
  variant = "primary",
  children,
}) => {
  const getVariantStyles = () => {
    if (variant === "secondary") {
      return outline
        ? { backgroundColor: "white", borderColor: "#6B7280" }
        : { backgroundColor: "#6B7280", borderColor: "#6B7280" };
    }

    return outline
      ? { backgroundColor: "white", borderColor: "#e11d48" }
      : { backgroundColor: "#e11d48", borderColor: "#e11d48" };
  };

  const getTextColor = () => {
    if (variant === "secondary") {
      return outline ? "#6B7280" : "white";
    }
    return outline ? "#e11d48" : "white";
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        getVariantStyles(),
        small ? styles.small : styles.large,
        disabled && styles.disabled,
      ]}
    >
      {Icon && iconPosition === "left" && <Icon size={24} />}
      {children ? (
        <View style={styles.childrenContainer}>{children}</View>
      ) : (
        <Text style={[styles.label, { color: getTextColor() }]}>{label}</Text>
      )}
      {Icon && iconPosition === "right" && <Icon size={24} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 2,
  },
  small: {
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  large: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
  },
  childrenContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
});

export default Button;
