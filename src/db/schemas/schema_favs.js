import { integer, pgTable, varchar, date, text, primaryKey, uuid } from "drizzle-orm/pg-core";
import { teamsTable } from "./schema_teams.js";
import { usersTable } from "./schema_users.js";


export const favoritesTable = pgTable("favorites", {
    id_team: uuid()
        .defaultRandom()
        .notNull()
        .references(() => teamsTable.id_team, { onDelete: "cascade" }),
    id_user: uuid()
        .defaultRandom()
        .notNull()
        .references(() => usersTable.id_users, { onDelete: "cascade" }),
    date_created: date().notNull(),

},
(table) => [primaryKey({ columns: [table.id_team, table.id_user] })]
);
