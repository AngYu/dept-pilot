import { pgTable, uuid, text, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { organizations } from "./organizations.js";
import { tasks } from "./tasks.js";

export const datasets = pgTable(
  "datasets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id").notNull().references(() => organizations.id),
    name: text("name").notNull(),
    description: text("description"),
    type: text("type").notNull().default("other"), // image, log, binary, config, other
    version: text("version"),
    storagePath: text("storage_path"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("datasets_org_idx").on(table.orgId),
  }),
);

export const datasetItems = pgTable(
  "dataset_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    datasetId: uuid("dataset_id").notNull().references(() => datasets.id),
    name: text("name").notNull(),
    filePath: text("file_path"),
    label: text("label"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    datasetIdx: index("dataset_items_dataset_idx").on(table.datasetId),
  }),
);

export const resourceRequests = pgTable(
  "resource_requests",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    requesterTaskId: uuid("requester_task_id").notNull().references(() => tasks.id),
    datasetId: uuid("dataset_id").references(() => datasets.id),
    providerRole: text("provider_role").notNull(),
    status: text("status").notNull().default("pending"), // pending, fulfilled, rejected
    fulfilledBy: uuid("fulfilled_by"),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    taskIdx: index("resource_requests_task_idx").on(table.requesterTaskId),
    statusIdx: index("resource_requests_status_idx").on(table.status),
  }),
);
