import { sql } from "drizzle-orm";
import { date, integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { callPlacements, languages } from "../lib/office";

// One aggregate per island day and call-to-action, not a record of individual visitors.
export const callCounts = pgTable("call_counts", {
  day: date("day").notNull().default(sql`(now() at time zone 'Indian/Reunion')::date`),
  placement: text("placement", { enum: callPlacements }).notNull(),
  language: text("language", { enum: languages }).notNull(),
  taps: integer("taps").notNull().default(1),
}, (table) => [primaryKey({ columns: [table.day, table.placement, table.language] })]);
