import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const profiles = sqliteTable("profiles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ownerEmail: text("owner_email").notNull().unique(),
  handle: text("handle").notNull().unique(),
  displayName: text("display_name").notNull(),
  bio: text("bio").notNull().default("Музыка — это память, которой дали голос."),
  accent: text("accent").notNull().default("violet"),
  nameStyle: text("name_style").notNull().default("classic"),
  frameStyle: text("frame_style").notNull().default("none"),
  supporterTier: text("supporter_tier").notNull().default("free"),
  followers: integer("followers").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
