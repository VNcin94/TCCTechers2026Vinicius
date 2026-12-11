
import request from "supertest";
import app from "../src/server/app.js";

describe("Testes das rotas de times", () => {

  let teamId;

  // GET - Listar todos os times
  test("Deve listar todos os times", async () => {
    const response = await request(app)
      .get("/teams");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    if (response.body.length > 0) {
      expect(response.body[0]).toHaveProperty("id_team");
      expect(response.body[0]).toHaveProperty("name");

      teamId = response.body[0].id_team;
    }
  });

  // GET - Buscar time pelo ID
  test("Deve buscar um time pelo ID", async () => {
    expect(teamId).toBeDefined();

    const response = await request(app)
      .get(`/teams/${teamId}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    expect(response.body[0].id_team).toBe(teamId);
  });

});
