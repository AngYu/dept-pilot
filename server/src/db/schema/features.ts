import { pgTable, uuid, text, timestamp, date, index } from "drizzle-orm/pg-core";
import { products } from "./products.js";
import { releases } from "./releases.js";
import { members } from "./members.js";

export const features = pgTable(
  "features",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id").notNull().references(() => products.id),
    title: text("title").notNull(),
    description: text("description"),
    priority: text("priority").notNull().default("medium"), // critical, high, medium, low
    status: text("status").notNull().default("draft"), // draft, planned, in_progress, done, cancelled
    deadline: date("deadline"),
    targetReleaseId: uuid("target_release_id").references(() => releases.id),
    createdBy: uuid("created_by").references(() => members.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("features_product_idx").on(table.productId),
    statusIdx: index("features_status_idx").on(table.productId, table.status),
  }),
);
