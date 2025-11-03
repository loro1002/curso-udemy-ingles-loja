import express from "express";
import UserController from "./app/controllers/UserController.js";
import { authMiddleware, isAdmin } from "./middlewares/auth.js";
import ProductController from "./app/controllers/ProductController.js";
const routes = express.Router();

//User
routes.post("/register", UserController.register);
routes.post("/login", UserController.login);
routes.put("/user/:id", authMiddleware, UserController.update);

//Products
routes.post("/products", authMiddleware, isAdmin, ProductController.create);
routes.get("/products", ProductController.get);
routes.delete("/products/:id", authMiddleware, isAdmin, ProductController.delete);
routes.put("/products/:id", authMiddleware, isAdmin, ProductController.update);

export default routes;
