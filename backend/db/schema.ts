
import { pgTable, serial, text, varchar ,timestamp} from "drizzle-orm/pg-core";

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  fullname: text('fullname').notNull(),
  email:varchar('email',{length:255}).notNull().unique(),
  password:text("password").notNull(),
  resetToken:text("rest_token"),
  resetTokenExpire:timestamp("rest_token_expire"),
  createdAt:timestamp("created_at").defaultNow().notNull(),
});
export type User=typeof users.$inferSelect;
export  type Newuser=typeof users.$inferInsert;