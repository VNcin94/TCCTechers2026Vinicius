
import { db } from "../../db/index.js";
import { favoritesTable } from "../../db/schemas/schema_favs.js";
import { teamsTable } from "../../db/schemas/schema_teams.js";
import { eq, and } from "drizzle-orm";

// Adicionar time aos favoritos
export const addFavorite = async (req, res) => {
  try {
    const { id_user, id_team } = req.body;

    if (!id_user || !id_team) {
      return res.status(400).json({
        message: "Informe o ID do usuário e do time."
      });
    }

    const newFavorite = await db
      .insert(favoritesTable)
      .values({
        id_user,
        id_team,
        date_created: new Date().toISOString().split("T")[0]
      })
      .returning();

    return res.status(201).json({
      message: "Time adicionado aos favoritos!",
      favorite: newFavorite[0]
    });

  } catch (error) {
    console.error(error);

    if (error.cause?.code === "23505" || error.code === "23505") {
      return res.status(409).json({
        message: "Este time já está nos favoritos do usuário."
      });
    }

    return res.status(500).json({
      message: "Erro ao adicionar time aos favoritos."
    });
  }
};


// Listar times favoritos de um usuário
export const getFavorites = async (req, res) => {
  try {
    const { id_user } = req.params;

    const favorites = await db
      .select({
        id_team: teamsTable.id_team,
        name: teamsTable.name,
        shield: teamsTable.shield,
        city: teamsTable.city,
        year_foundation: teamsTable.year_foundation,
        history: teamsTable.history,
        description: teamsTable.description,
        state: teamsTable.state,
        date_created: favoritesTable.date_created
      })
      .from(favoritesTable)
      .innerJoin(
        teamsTable,
        eq(favoritesTable.id_team, teamsTable.id_team)
      )
      .where(eq(favoritesTable.id_user, id_user));

    return res.status(200).json(favorites);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao buscar times favoritos."
    });
  }
};


// Remover time dos favoritos
export const removeFavorite = async (req, res) => {
  try {
    const { id_user, id_team } = req.params;

    if (!id_user || !id_team) {
      return res.status(400).json({
        message: "Informe o ID do usuário e do time."
      });
    }

    await db
      .delete(favoritesTable)
      .where(
        and(
          eq(favoritesTable.id_user, id_user),
          eq(favoritesTable.id_team, id_team)
        )
      );

    return res.status(200).json({
      message: "Time removido dos favoritos!"
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao remover time dos favoritos."
    });
  }
};
