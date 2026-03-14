import { pgTable, uuid, text, timestamp, date, index } from "drizzle-orm/pg-core";
import { products } from "./products.js";

export const releases = pgTable(
  "releases",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id").notNull().references(() => products.id),
    version: text("version").notNull(),
    status: text("status").notNull().default("planned"), // planned, in_progress, released, cancelled
    targetDate: date("target_date"),
    freezeDate: date("freeze_date"),
    releasedAt: timestamp("released_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    productIdx: index("releases_product_idx").on(table.productId),
  }),
);
