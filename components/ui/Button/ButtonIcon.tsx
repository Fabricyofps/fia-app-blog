import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface ButtonIconProps {
  name: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  size?: number;
  color?: string;
  variant?: "primary" | "secondary";
  outline?: boolean;
  disabled?: boolean;
  style?: any;
}

const ButtonIcon: React.FC<ButtonIconProps> = ({
  name,
  onPress,
  size = 16,
  color,
  variant = "primary",
  outline = false,
  disabled = false,
  style,
}) => {
  const getIconColor = () => {
    if (color) return color;
    if (variant === "secondary") {
      return outline ? "#6B7280" : "white";
    }
    return outline ? "#e11d48" : "white";
  };

  const getButtonStyles = () => {
    const baseStyles = [styles.button, style];
    if (variant === "secondary") {
      baseStyles.push(
        outline
          ? { backgroundColor: "white", borderColor: "#6B7280" }
          : { backgroundColor: "#6B7280", borderColor: "#6B7280" }
      );
    } else {
      baseStyles.push(
        outline
          ? { backgroundColor: "white", borderColor: "#e11d48" }
          : { backgroundColor: "#e11d48", borderColor: "#e11d48" }
      );
    }
    if (disabled) baseStyles.push(styles.disabled);
    return baseStyles;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={getButtonStyles()}
    >
      <Ionicons name={name} size={size} color={getIconColor()} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    padding: 12,
    borderWidth: 2,
  },
  disabled: {
    opacity: 0.6,
  },
});

export default ButtonIcon;
