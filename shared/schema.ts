import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum('user_role', ['OWNER', 'SITTER']);
export const petTypeEnum = pgEnum('pet_type', ['Dog', 'Cat', 'Bird', 'Rabbit', 'Fish', 'Other']);
export const indianCityEnum = pgEnum('indian_city', [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 
  'Kolkata', 'Pune', 'Jaipur', 'Ahmedabad', 'Lucknow',
  'Surat', 'Kanpur', 'Nagpur', 'Indore', 'Thane',
  'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara'
]);

// Tables
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const petRequests = pgTable("pet_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ownerId: varchar("owner_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  petType: petTypeEnum("pet_type").notNull(),
  location: indianCityEnum("location").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const petSitters = pgTable("pet_sitters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sitterId: varchar("sitter_id").notNull().unique().references(() => users.id, { onDelete: 'cascade' }),
  location: indianCityEnum("location").notNull(),
  availability: text("availability").array().notNull().default(sql`'{}'::text[]`),
  description: text("description").notNull(),
  specialties: text("specialties").array().notNull().default(sql`'{}'::text[]`),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  petRequests: many(petRequests),
  sitterProfile: one(petSitters),
}));

export const petRequestsRelations = relations(petRequests, ({ one }) => ({
  owner: one(users, {
    fields: [petRequests.ownerId],
    references: [users.id],
  }),
}));

export const petSittersRelations = relations(petSitters, ({ one }) => ({
  sitter: one(users, {
    fields: [petSitters.sitterId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertPetRequestSchema = createInsertSchema(petRequests).omit({
  id: true,
  createdAt: true,
});

export const insertPetSitterSchema = createInsertSchema(petSitters).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type SafeUser = Omit<User, 'password'>; // User without password for API responses
export type InsertUser = z.infer<typeof insertUserSchema>;
export type PetRequest = typeof petRequests.$inferSelect;
export type InsertPetRequest = z.infer<typeof insertPetRequestSchema>;
export type PetSitter = typeof petSitters.$inferSelect;
export type InsertPetSitter = z.infer<typeof insertPetSitterSchema>;

// Enum types for frontend use
export type UserRole = 'OWNER' | 'SITTER';
export type PetType = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Fish' | 'Other';
export type IndianCity = 'Delhi' | 'Mumbai' | 'Bangalore' | 'Chennai' | 'Hyderabad' | 'Kolkata' | 'Pune' | 'Jaipur' | 'Ahmedabad' | 'Lucknow' | 'Surat' | 'Kanpur' | 'Nagpur' | 'Indore' | 'Thane' | 'Bhopal' | 'Visakhapatnam' | 'Pimpri-Chinchwad' | 'Patna' | 'Vadodara';
