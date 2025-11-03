import bcrypt from "bcryptjs";
import { ulid } from "ulid";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function generateId() {
  return ulid();
}

export async function hashPassword(password) {
  if (!password) throw new Error("Senha não pode estar vazia.");
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

export async function comparePassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

export function generateToken(payload, expiresIn = "1d") {
  if (!process.env.JWT_SECRET)
    throw new Error("JWT_SECRET não definido no .env");
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
}

export function verifyToken(token) {
  if (!process.env.JWT_SECRET)
    throw new Error("JWT_SECRET não definido no .env");
  return jwt.verify(token, process.env.JWT_SECRET);
}

export function validateRequired(value, name = "Campo") {
  if (!value || value.trim() === "") {
    throw new Error(`${name} é obrigatório.`);
  }
  return value.trim();
}

export function validatePositiveNumber(value, name = "Valor") {
  if (typeof value !== "number" || value <= 0) {
    throw new Error(`${name} deve ser um número positivo.`);
  }
  return value;
}

export function generatePassword(length = 12) {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

export const slugify = (text) => {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
};
