import { pgTable, uuid, text, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { organizations } from "./organizations.js";

export const activityLog = pgTable(
  "activity_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id").notNull().references(() => organizations.id),
    actorId: uuid("actor_id"),
    action: text("action").notNull(), // created, updated, deleted, status_changed, assigned, commented
    entityType: text("entity_type").notNull(), // product, feature, task, member, department
    entityId: uuid("entity_id").notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("activity_log_org_idx").on(table.orgId, table.createdAt),
    entityIdx: index("activity_log_entity_idx").on(table.entityType, table.entityId),
  }),
);
