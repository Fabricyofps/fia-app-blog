import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface TextAreaProps {
  id: string;
  label: string;
  rows?: number;
  disabled?: boolean;
  register: any;
  errors: any;
  required?: boolean;
  defaultValue?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
  id,
  label,
  rows = 10,
  disabled,
  register,
  errors,
  required,
  defaultValue,
}) => {
  const hasError = errors[id];

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.textInput,
          hasError && styles.errorBorder,
          disabled && styles.disabled,
        ]}
        multiline
        numberOfLines={rows}
        editable={!disabled}
        defaultValue={defaultValue}
        placeholder={label}
        {...register(id, { required })}
      />
      {hasError && <Text style={styles.errorText}>{label} é obrigatório</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
    marginBottom: 16,
  },
  textInput: {
    width: "100%",
    padding: 16,
    paddingTop: 24,
    fontSize: 16,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    fontWeight: "300",
    textAlignVertical: "top",
    backgroundColor: "white",
  },
  errorBorder: {
    borderColor: "#F43F5E",
  },
  disabled: {
    opacity: 0.7,
  },
  errorText: {
    color: "#F43F5E",
    fontSize: 14,
    marginTop: 4,
  },
});

export default TextArea;
