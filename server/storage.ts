import { 
  users, 
  petRequests, 
  petSitters,
  type User, 
  type SafeUser,
  type InsertUser,
  type PetRequest,
  type InsertPetRequest,
  type PetSitter,
  type InsertPetSitter,
  type IndianCity,
  type PetType
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, ilike, inArray, sql } from "drizzle-orm";
import bcrypt from "bcryptjs";

// Updated interface with all CRUD methods for ThePetNest
export interface IStorage {
  // User methods
  getSafeUser(id: string): Promise<SafeUser | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>; // Internal use only for auth
  createUser(user: InsertUser): Promise<SafeUser>;
  verifyPassword(email: string, password: string): Promise<User | null>;
  
  // Pet Request methods
  getPetRequest(id: string): Promise<PetRequest | undefined>;
  getPetRequestsByOwner(ownerId: string): Promise<PetRequest[]>;
  getAllPetRequests(): Promise<PetRequest[]>;
  searchPetRequests(filters: {
    location?: IndianCity;
    petType?: PetType;
    startDate?: Date;
    endDate?: Date;
  }): Promise<PetRequest[]>;
  createPetRequest(request: InsertPetRequest): Promise<PetRequest>;
  updatePetRequest(id: string, updates: Partial<InsertPetRequest>): Promise<PetRequest | undefined>;
  deletePetRequest(id: string): Promise<boolean>;
  
  // Pet Sitter methods
  getPetSitter(id: string): Promise<PetSitter | undefined>;
  getPetSitterByUserId(sitterId: string): Promise<PetSitter | undefined>;
  getAllPetSitters(): Promise<PetSitter[]>;
  searchPetSitters(filters: {
    location?: IndianCity;
    specialties?: string[];
  }): Promise<PetSitter[]>;
  createPetSitter(sitter: InsertPetSitter): Promise<PetSitter>;
  updatePetSitter(id: string, updates: Partial<InsertPetSitter>): Promise<PetSitter | undefined>;
  deletePetSitter(id: string): Promise<boolean>;
}

// DatabaseStorage implementation using Drizzle ORM
export class DatabaseStorage implements IStorage {
  // User methods
  async getSafeUser(id: string): Promise<SafeUser | undefined> {
    const [user] = await db.select({
      id: users.id,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt
    }).from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<SafeUser> {
    // Hash password before storing
    const hashedPassword = await bcrypt.hash(insertUser.password, 12);
    
    const [user] = await db
      .insert(users)
      .values({
        ...insertUser,
        password: hashedPassword
      })
      .returning({
        id: users.id,
        email: users.email,
        role: users.role,
        createdAt: users.createdAt
      });
    return user;
  }
  
  // Helper method for password verification
  async verifyPassword(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  // Pet Request methods
  async getPetRequest(id: string): Promise<PetRequest | undefined> {
    const [request] = await db.select().from(petRequests).where(eq(petRequests.id, id));
    return request || undefined;
  }

  async getPetRequestsByOwner(ownerId: string): Promise<PetRequest[]> {
    return await db.select().from(petRequests).where(eq(petRequests.ownerId, ownerId));
  }

  async getAllPetRequests(): Promise<PetRequest[]> {
    return await db.select().from(petRequests);
  }

  async searchPetRequests(filters: {
    location?: IndianCity;
    petType?: PetType;
    startDate?: Date;
    endDate?: Date;
  }): Promise<PetRequest[]> {
    const conditions = [];
    
    if (filters.location) {
      conditions.push(eq(petRequests.location, filters.location));
    }
    if (filters.petType) {
      conditions.push(eq(petRequests.petType, filters.petType));
    }
    if (filters.startDate) {
      conditions.push(gte(petRequests.startDate, filters.startDate));
    }
    if (filters.endDate) {
      conditions.push(lte(petRequests.endDate, filters.endDate));
    }

    if (conditions.length === 0) {
      return await db.select().from(petRequests);
    }
    
    return await db.select().from(petRequests).where(and(...conditions));
  }

  async createPetRequest(request: InsertPetRequest): Promise<PetRequest> {
    const [created] = await db
      .insert(petRequests)
      .values(request)
      .returning();
    return created;
  }

  async updatePetRequest(id: string, updates: Partial<InsertPetRequest>): Promise<PetRequest | undefined> {
    const [updated] = await db
      .update(petRequests)
      .set(updates)
      .where(eq(petRequests.id, id))
      .returning();
    return updated || undefined;
  }

  async deletePetRequest(id: string): Promise<boolean> {
    const result = await db.delete(petRequests).where(eq(petRequests.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Pet Sitter methods
  async getPetSitter(id: string): Promise<PetSitter | undefined> {
    const [sitter] = await db.select().from(petSitters).where(eq(petSitters.id, id));
    return sitter || undefined;
  }

  async getPetSitterByUserId(sitterId: string): Promise<PetSitter | undefined> {
    const [sitter] = await db.select().from(petSitters).where(eq(petSitters.sitterId, sitterId));
    return sitter || undefined;
  }

  async getAllPetSitters(): Promise<PetSitter[]> {
    return await db.select().from(petSitters);
  }

  async searchPetSitters(filters: {
    location?: IndianCity;
    specialties?: string[];
  }): Promise<PetSitter[]> {
    const conditions = [];
    
    if (filters.location) {
      conditions.push(eq(petSitters.location, filters.location));
    }
    if (filters.specialties && filters.specialties.length > 0) {
      // Use PostgreSQL array contains operator (@>) to check if sitter has all requested specialties
      conditions.push(sql`${petSitters.specialties} @> ${filters.specialties}::text[]`);
    }

    if (conditions.length === 0) {
      return await db.select().from(petSitters);
    }
    
    return await db.select().from(petSitters).where(and(...conditions));
  }

  async createPetSitter(sitter: InsertPetSitter): Promise<PetSitter> {
    const [created] = await db
      .insert(petSitters)
      .values(sitter)
      .returning();
    return created;
  }

  async updatePetSitter(id: string, updates: Partial<InsertPetSitter>): Promise<PetSitter | undefined> {
    const [updated] = await db
      .update(petSitters)
      .set(updates)
      .where(eq(petSitters.id, id))
      .returning();
    return updated || undefined;
  }

  async deletePetSitter(id: string): Promise<boolean> {
    const result = await db.delete(petSitters).where(eq(petSitters.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
