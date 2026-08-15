export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

export const validateLogin = (
  email: string,
  password: string
): LoginValidationErrors => {
  const errors: LoginValidationErrors = {};

  const normalizedEmail = email.trim();

  if (!normalizedEmail) {
    errors.email = 'Informe seu e-mail.';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      errors.email = 'Informe um e-mail válido.';
    }
  }

  if (!password) {
    errors.password = 'Informe sua senha.';
  } else if (password.length < 6) {
    errors.password = 'A senha deve ter pelo menos 6 caracteres.';
  }

  return errors;
};

export const hasLoginErrors = (
  errors: LoginValidationErrors
): boolean => {
  return Boolean(errors.email || errors.password);
};