import { integer, pgTable, varchar, date, text, primaryKey } from "drizzle-orm/pg-core";
import { teamsTable } from "./schema_teams.js";
import { usersTable } from "./schema_users.js";


export const favoritesTable = pgTable("favorites", {
    id_team: varchar(36)
        .notNull()
        .references(() => teamsTable.id_team, { onDelete: "cascade" }),
    id_user: varchar(36)
        .notNull()
        .references(() => usersTable.id_users, { onDelete: "cascade" }),
    date_created: date().notNull(),

},
(table) => [primaryKey({ columns: [table.id_team, table.id_user] })]
);