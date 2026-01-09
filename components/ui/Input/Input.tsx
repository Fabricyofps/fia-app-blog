import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface InputProps {
  control: any;
  name: string;
  label: string;
  type?: "text" | "email" | "number" | "password";
  disabled?: boolean;
  formatPrice?: boolean;
  required?: boolean;
  error?: boolean;
  secureTextEntry?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

const Input: React.FC<InputProps> = ({
  control,
  name,
  label,
  type = "text",
  disabled,
  formatPrice,
  required,
  error,
  secureTextEntry = false,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getKeyboardType = () => {
    if (type === "email") return "email-address";
    if (type === "number") return "numeric";
    return "default";
  };

  const shouldSecureText =
    (type === "password" || secureTextEntry) && !isPasswordVisible;

  const handleFocus = () => {};

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={styles.container}>
      {formatPrice && (
        <Ionicons
          name="cash-outline"
          size={24}
          color="#4B5563"
          style={styles.icon}
        />
      )}

      <Controller
        control={control}
        name={name}
        rules={{ required }}
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <View style={styles.inputContainer}>
              <TextInput
                style={[
                  styles.input,
                  formatPrice && styles.paddingLeft,
                  (type === "password" || secureTextEntry) &&
                    styles.paddingRight,
                  error && styles.errorBorder,
                  disabled && styles.disabled,
                ]}
                placeholder={label}
                placeholderTextColor="#9CA3AF"
                editable={!disabled}
                keyboardType={getKeyboardType()}
                secureTextEntry={shouldSecureText}
                onChangeText={onChange}
                onBlur={onBlur}
                onFocus={handleFocus}
                value={value}
                accessibilityLabel={accessibilityLabel}
                accessibilityHint={accessibilityHint}
              />
              {(type === "password" || secureTextEntry) && (
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.eyeIcon}
                  accessibilityLabel={
                    isPasswordVisible ? "Ocultar senha" : "Mostrar senha"
                  }
                >
                  <Ionicons
                    name={isPasswordVisible ? "eye-off" : "eye"}
                    size={20}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              )}
            </View>
          </>
        )}
      />

      <Text style={[styles.label, error && styles.errorText]}>
        {label}
        {required && <Text style={{ color: "red" }}> *</Text>}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 8,
  },
  inputContainer: {
    position: "relative",
  },
  icon: {
    position: "absolute",
    top: 20,
    left: 10,
    zIndex: 1,
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    color: "black",
  },
  paddingLeft: {
    paddingLeft: 40,
  },
  paddingRight: {
    paddingRight: 40,
  },
  eyeIcon: {
    position: "absolute",
    right: 10,
    top: 15,
    zIndex: 1,
  },
  errorBorder: {
    borderColor: "#F43F5E",
  },
  disabled: {
    opacity: 0.7,
  },
  label: {
    position: "absolute",
    top: -10,
    left: 12,
    backgroundColor: "white",
    paddingHorizontal: 4,
    fontSize: 14,
    color: "#9CA3AF",
  },
  errorText: {
    color: "#F43F5E",
  },
});

export default Input;
