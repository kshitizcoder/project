import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const notes = sqliteTable("notes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  note: text("note", { mode: "json" }).notNull(), // 👈 store as JSON array
  createdAt: integer("created_at").default(Date.now()),
});

// Export Task to use as an interface in your app
export type NoteRow = typeof notes.$inferSelect;
