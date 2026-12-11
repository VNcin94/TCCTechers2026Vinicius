
import request from "supertest";
import app from "../src/server/app.js";

describe("Testes das rotas de usuários", () => {

  let userId;

  const userData = {
    name: "Usuário Teste",
    password: "123456",
    email: `teste${Date.now()}@email.com`,
    type_user: "user"
  };

  // POST - Criar usuário
  test("Deve criar um usuário", async () => {
    const response = await request(app)
      .post("/users")
      .send(userData);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("id_users");
    expect(response.body.name).toBe(userData.name);
    expect(response.body.email).toBe(userData.email);

    userId = response.body.id_users;
  });

  // GET - Buscar usuário pelo ID
  test("Deve buscar um usuário pelo ID", async () => {
    const response = await request(app)
      .get(`/users/${userId}`);

    expect(response.status).toBe(200);
    expect(response.body.id_users).toBe(userId);
    expect(response.body.name).toBe(userData.name);
  });

  // PUT - Atualizar usuário
  test("Deve atualizar um usuário", async () => {
    const updatedData = {
      name: "Usuário Atualizado",
      password: "654321",
      email: userData.email,
      type_user: "admin"
    };

    const response = await request(app)
      .put(`/users/${userId}`)
      .send(updatedData);

    expect(response.status).toBe(200);
    expect(response.body.name).toBe(updatedData.name);
    expect(response.body.type_user).toBe(updatedData.type_user);
  });

  // GET - Usuário inexistente
 test("Deve retornar 404 ao buscar usuário inexistente", async () => {
  const response = await request(app)
    .get("/users/00000000-0000-0000-0000-000000000000");

  expect(response.status).toBe(404);
  expect(response.body.message).toBe("Usuário não encontrado.");
});


  // PUT - Usuário inexistente
 test("Deve retornar 404 ao atualizar usuário inexistente", async () => {
  const response = await request(app)
    .put("/users/00000000-0000-0000-0000-000000000000")
    .send(userData);

  expect(response.status).toBe(404);
  expect(response.body.message).toBe("Usuário não encontrado.");
});

});
