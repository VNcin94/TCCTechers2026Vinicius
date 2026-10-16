import {uuid, integer, pgTable, varchar, date, text } from "drizzle-orm/pg-core";

export const teamsTable = pgTable("teams", {
  id_team: uuid().primaryKey().defaultRandom(),
  name: varchar(255).notNull(),
  shield: varchar(255).notNull(),
  city: varchar(255).notNull(),
  year_foundation: integer().notNull(),
  date_created: date().notNull(),
  history: text().notNull(),
  description: text().notNull(),
  state: varchar(255).notNull(),
});
