import { pgTable, uuid, text, timestamp, boolean, index } from "drizzle-orm/pg-core";
import { organizations } from "./organizations.js";
import { tasks } from "./tasks.js";
import { features } from "./features.js";

export const scheduleAlerts = pgTable(
  "schedule_alerts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id").notNull().references(() => organizations.id),
    taskId: uuid("task_id").references(() => tasks.id),
    featureId: uuid("feature_id").references(() => features.id),
    type: text("type").notNull(), // deadline_risk, blocked_too_long, behind_schedule
    severity: text("severity").notNull().default("warning"), // warning, critical
    message: text("message").notNull(),
    resolved: boolean("resolved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("schedule_alerts_org_idx").on(table.orgId, table.resolved),
  }),
);
