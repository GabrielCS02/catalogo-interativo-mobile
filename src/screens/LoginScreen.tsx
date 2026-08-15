import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useAppDispatch } from "../store/hooks";
import { login } from "../store/slices/authSlice";
import {
  hasLoginErrors,
  LoginValidationErrors,
  validateLogin,
} from "../utils/authValidation";

export function LoginScreen() {
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginValidationErrors>({});

  const handleLogin = () => {
    const validationErrors = validateLogin(email, password);

    setErrors(validationErrors);

    if (hasLoginErrors(validationErrors)) {
      return;
    }

    dispatch(
      login({
        email: email.trim(),
      }),
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Bem-vindo de volta!</Text>

          <Text style={styles.subtitle}>
            Insira seus dados para entrar na sua conta.
          </Text>
        </View>
      </View>

      <View style={styles.formArea}>
        <View style={styles.card}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>E-mail</Text>

            <TextInput
              style={[
                styles.input,
                errors.email ? styles.inputError : undefined,
              ]}
              placeholder="seuemail@exemplo.com"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={(value) => {
                setEmail(value);

                if (errors.email) {
                  setErrors((currentErrors) => ({
                    ...currentErrors,
                    email: undefined,
                  }));
                }
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />

            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Senha</Text>

            <TextInput
              style={[
                styles.input,
                errors.password ? styles.inputError : undefined,
              ]}
              placeholder="Digite sua senha"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={(value) => {
                setPassword(value);

                if (errors.password) {
                  setErrors((currentErrors) => ({
                    ...currentErrors,
                    password: undefined,
                  }));
                }
              }}
              secureTextEntry
            />

            {errors.password ? (
              <Text style={styles.errorText}>{errors.password}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  header: {
  height: '40%',
  backgroundColor: '#2f6bea',
  paddingHorizontal: 24,
},

  headerContent: {
  width: '100%',
  maxWidth: 420,
  alignSelf: 'center',
  marginTop: 120,
},

  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
  },

  subtitle: {
    color: "#ffffff",
    fontSize: 13,
    lineHeight: 18,
  },

  formArea: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 20,
    marginTop: -60,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 3,
  },

  fieldContainer: {
    marginBottom: 18,
  },

  label: {
    color: "#111827",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 7,
  },

  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 5,
    paddingHorizontal: 12,
    color: "#111827",
    fontSize: 14,
    backgroundColor: "#ffffff",
  },

  inputError: {
    borderColor: "#ef4444",
  },

  errorText: {
    marginTop: 5,
    fontSize: 11,
    color: "#ef4444",
  },

  button: {
    height: 44,
    backgroundColor: "#2f6bea",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
