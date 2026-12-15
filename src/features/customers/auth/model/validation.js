const passwordPolicy = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

export function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '') ? '' : 'Informe um e-mail válido.'
}

export function validatePassword(value) {
  return passwordPolicy.test(value || '')
    ? ''
    : 'Use pelo menos 8 caracteres, com letras maiúsculas e minúsculas, número e caractere especial.'
}

export function validateLogin(values) {
  return {
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  }
}

export function validateRegistration(values) {
  return {
    name: values.name.trim() ? '' : 'Informe seu nome.',
    email: validateEmail(values.email),
    password: validatePassword(values.password),
    confirmPassword: values.confirmPassword === values.password ? '' : 'As senhas não correspondem.',
  }
}

export function hasValidationErrors(errors) {
  return Object.values(errors).some(Boolean)
}
