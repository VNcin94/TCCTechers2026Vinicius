import { integer, pgTable, varchar, date, text, uuid } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id_users: uuid().primaryKey().defaultRandom(),
  name: varchar(255).notNull(),
  password: varchar(255).notNull(),
  email: varchar(255).notNull().unique(),
  type_user: varchar(255).notNull(),
  date_created: date().notNull(),
});