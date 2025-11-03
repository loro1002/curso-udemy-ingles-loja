// middleware/auth.js
import { verifyToken } from "../utils/helpers.js";

export function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    
    if (!token) {
      return res.status(401).json({ message: "AU0013 - Token não fornecido" });
    }

    // Decodifica o token e pega os dados do payload
    const decoded = verifyToken(token);
    
    // Adiciona na requisição para usar nas rotas
    req.user = decoded; // { id: "abc123", email: "joao@...", role: "customer" }
    
    next();
  } catch (error) {
    return res.status(401).json({ message: "AU0014 - Token inválido" });
  }
}

// Middleware para verificar se é admin
export function isAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "AU0016 - Acesso negado" });
  }
  next();
}