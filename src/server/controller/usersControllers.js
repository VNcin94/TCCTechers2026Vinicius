
import { db } from "../../db/index.js";
import { usersTable } from "../../db/schemas/schema_users.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

// Criar usuário
export const createUser = async (req, res) => {
  try {
    const { name, password, email } = req.body;

    if (!name || !password || !email) {
      return res.status(400).json({
        message: "Preencha nome, e-mail e senha."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "A senha deve ter pelo menos 6 caracteres."
      });
    }

    const emailExistente = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (emailExistente.length > 0) {
      return res.status(409).json({
        message: "Este e-mail já está cadastrado."
      });
    }

    const senhaHash = await bcrypt.hash(password, 10);

    const newUser = await db
      .insert(usersTable)
      .values({
        name,
        password: senhaHash,
        email,
        type_user: "user",
        date_created: new Date().toISOString().split("T")[0],
      })
      .returning();

    const { password: _, ...usuarioSemSenha } = newUser[0];

    return res.status(201).json(usuarioSemSenha);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao criar usuário."
    });
  }
};

// Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Informe seu e-mail e senha."
      });
    }

    const resultado = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (resultado.length === 0) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos."
      });
    }

    const usuario = resultado[0];

    const senhaCorreta = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos."
      });
    }

    const { password: _, ...usuarioSemSenha } = usuario;

    return res.status(200).json({
      message: "Login realizado com sucesso.",
      user: usuarioSemSenha
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao realizar login."
    });
  }
};

// Buscar usuário pelo ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id_users, id));

    if (user.length === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    const { password: _, ...usuarioSemSenha } = user[0];

    return res.status(200).json(usuarioSemSenha);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao buscar usuário."
    });
  }
};

// Atualizar usuário
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, password, email, type_user } = req.body;

    const dadosAtualizados = {
      name,
      email,
      type_user,
    };

    if (password) {
      dadosAtualizados.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await db
      .update(usersTable)
      .set(dadosAtualizados)
      .where(eq(usersTable.id_users, id))
      .returning();

    if (updatedUser.length === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    const { password: _, ...usuarioSemSenha } = updatedUser[0];

    return res.status(200).json(usuarioSemSenha);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erro ao atualizar usuário."
    });
  }
};
