
import request from "supertest";
import app from "../src/server/app.js";

describe("Testes das rotas de favoritos", () => {

  let userId;
  let teamId;

  // Preparar usuário e time para os testes
  beforeAll(async () => {
    const userResponse = await request(app)
      .post("/users")
      .send({
        name: "Usuário Teste Favoritos",
        password: "123456",
        email: `favoritos${Date.now()}@email.com`,
        type_user: "user"
      });

    userId = userResponse.body.id_users;

    const teamsResponse = await request(app)
      .get("/teams");

    expect(teamsResponse.status).toBe(200);
    expect(teamsResponse.body.length).toBeGreaterThan(0);

    teamId = teamsResponse.body[0].id_team;
  });

  // POST - Adicionar time aos favoritos
  test("Deve adicionar um time aos favoritos", async () => {
    const response = await request(app)
      .post("/favorites")
      .send({
        id_user: userId,
        id_team: teamId
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe("Time adicionado aos favoritos!");
    expect(response.body.favorite.id_user).toBe(userId);
    expect(response.body.favorite.id_team).toBe(teamId);
  });

  // GET - Listar favoritos do usuário
  test("Deve listar os times favoritos de um usuário", async () => {
    const response = await request(app)
      .get(`/favorites/${userId}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    expect(
      response.body.some(team => team.id_team === teamId)
    ).toBe(true);
  });

  // POST - Tentar adicionar favorito sem informações
  test("Deve retornar 400 quando os IDs não forem informados", async () => {
    const response = await request(app)
      .post("/favorites")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Informe o ID do usuário e do time."
    );
  });

  // POST - Tentar adicionar favorito duplicado
  test("Deve retornar 409 quando o time já estiver nos favoritos", async () => {
    const response = await request(app)
      .post("/favorites")
      .send({
        id_user: userId,
        id_team: teamId
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      "Este time já está nos favoritos do usuário."
    );
  });

});
