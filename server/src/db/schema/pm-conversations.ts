import { pgTable, uuid, text, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { organizations } from "./organizations.js";

export type ConversationMessage = {
  role: "human" | "pm";
  content: string;
  timestamp: string;
};

export const pmConversations = pgTable(
  "pm_conversations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id").notNull().references(() => organizations.id),
    title: text("title"),
    messages: jsonb("messages").$type<ConversationMessage[]>().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("pm_conversations_org_idx").on(table.orgId),
  }),
);
