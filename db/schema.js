import { time } from "console";
import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  firstname: varchar({ length: 55 }).notNull(),
  lastname: varchar({ length: 55 }),
  email: varchar({ length: 55 }).notNull().unique(),
  password: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().$onUpdate(() => new Date()),
});

export default usersTable;
