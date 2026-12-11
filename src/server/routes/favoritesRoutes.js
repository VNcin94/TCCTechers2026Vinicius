
import { Router } from "express";

import {
  addFavorite,
  getFavorites,
  removeFavorite
} from "../controller/favoritesControllers.js";

const favoritesRoutes = Router();

// Adicionar time aos favoritos
favoritesRoutes.post("/", addFavorite);

// Listar favoritos de um usuário
favoritesRoutes.get("/:id_user", getFavorites);

// Remover time dos favoritos
favoritesRoutes.delete("/:id_user/:id_team", removeFavorite);

export default favoritesRoutes;
