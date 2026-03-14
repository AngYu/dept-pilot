import { pgTable, uuid, text, timestamp, date, index } from "drizzle-orm/pg-core";
import { features } from "./features.js";
import { members } from "./members.js";

export const tasks = pgTable(
  "tasks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    featureId: uuid("feature_id").notNull().references(() => features.id),
    title: text("title").notNull(),
    description: text("description"),
    assigneeId: uuid("assignee_id").references(() => members.id),
    status: text("status").notNull().default("todo"), // todo, in_progress, review, done, blocked
    estimatedStart: date("estimated_start"),
    estimatedEnd: date("estimated_end"),
    deadline: date("deadline"),
    actualStart: date("actual_start"),
    actualEnd: date("actual_end"),
    createdBy: uuid("created_by").references(() => members.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    featureIdx: index("tasks_feature_idx").on(table.featureId),
    assigneeIdx: index("tasks_assignee_idx").on(table.assigneeId),
    statusIdx: index("tasks_status_idx").on(table.featureId, table.status),
  }),
);

export const taskDependencies = pgTable(
  "task_dependencies",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    taskId: uuid("task_id").notNull().references(() => tasks.id),
    dependsOnTaskId: uuid("depends_on_task_id").notNull().references(() => tasks.id),
    type: text("type").notNull().default("blocks"), // blocks, needs_input
    status: text("status").notNull().default("pending"), // pending, resolved
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    taskIdx: index("task_deps_task_idx").on(table.taskId),
    dependsOnIdx: index("task_deps_depends_on_idx").on(table.dependsOnTaskId),
  }),
);
