

import { Router } from "express";

import {
  createUser,
  getUserById,
  updateUser,
  loginUser
} from "../controller/usersControllers.js";

const usersRoutes = Router();

// Cadastro
usersRoutes.post("/", createUser);

// Login
usersRoutes.post("/login", loginUser);

// Buscar usuário
usersRoutes.get("/:id", getUserById);

// Atualizar usuário
usersRoutes.put("/:id", updateUser);

export default usersRoutes;
