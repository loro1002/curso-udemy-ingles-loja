// Arquivo: utils/format.js

/**
 * Formata e valida um e-mail
 */
export function formatEmail(email) {
  const formatted = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formatted)) {
    throw new Error("E-mail inválido!");
  }

  return formatted;
}

/**
 * Formata um telefone para padrão (XX) XXXXX-XXXX
 */
export function formatPhone(phone) {
  // Remove tudo que não for número
  const digits = phone.replace(/\D/g, '');
  if (digits.length !== 11) {
    throw new Error("Telefone deve ter 11 dígitos (DDD + número).");
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/**
 * Formata um CPF (XXX.XXX.XXX-XX)
 */
export function formatCPF(cpf) {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) {
    throw new Error("CPF inválido.");
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

/**
 * Formata um valor monetário em R$ 123,45
 */
export function formatCurrency(value) {
  if (typeof value !== "number") throw new Error("Valor precisa ser um número.");
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * Formata uma data para DD/MM/YYYY
 */
export function formatDate(date) {
  const d = new Date(date);
  if (isNaN(d)) throw new Error("Data inválida.");
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}
