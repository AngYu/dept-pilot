import { pgTable, uuid, text, timestamp, index } from "drizzle-orm/pg-core";
import { organizations } from "./organizations.js";
import { departments } from "./departments.js";

export const members = pgTable(
  "members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id").notNull().references(() => organizations.id),
    departmentId: uuid("department_id").references(() => departments.id),
    name: text("name").notNull(),
    email: text("email"),
    role: text("role").notNull().default("member"), // pm, fw, driver, algo, qa, data_mgr, member
    title: text("title"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("members_org_idx").on(table.orgId),
    deptIdx: index("members_dept_idx").on(table.departmentId),
    roleIdx: index("members_role_idx").on(table.orgId, table.role),
  }),
);
