import { db } from "./db";
import {
  users, venues, slots, bookings, players, partnerRequests,
  type User, type InsertUser,
  type Venue, type InsertVenue,
  type Slot, type InsertSlot,
  type Booking, type InsertBooking,
  type Player, type InsertPlayer,
  type PartnerRequest, type InsertPartnerRequest
} from "@shared/schema";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Venues
  getVenues(): Promise<Venue[]>;
  getVenue(id: number): Promise<Venue | undefined>;
  createVenue(venue: InsertVenue): Promise<Venue>;

  // Slots
  getSlotsForVenue(venueId: number): Promise<Slot[]>;
  createSlot(slot: InsertSlot): Promise<Slot>;

  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookingsForUser(userId: number): Promise<Booking[]>;

  // Players
  getPlayers(): Promise<Player[]>;
  createPlayer(player: InsertPlayer): Promise<Player>;

  // Requests
  createPartnerRequest(request: InsertPartnerRequest): Promise<PartnerRequest>;
  getRequestsForUser(userId: number): Promise<PartnerRequest[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getVenues(): Promise<Venue[]> {
    return await db.select().from(venues);
  }

  async getVenue(id: number): Promise<Venue | undefined> {
    const [venue] = await db.select().from(venues).where(eq(venues.id, id));
    return venue;
  }

  async createVenue(venue: InsertVenue): Promise<Venue> {
    const [newVenue] = await db.insert(venues).values(venue).returning();
    return newVenue;
  }

  async getSlotsForVenue(venueId: number): Promise<Slot[]> {
    return await db.select().from(slots).where(eq(slots.venueId, venueId));
  }

  async createSlot(slot: InsertSlot): Promise<Slot> {
    const [newSlot] = await db.insert(slots).values(slot).returning();
    return newSlot;
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async getBookingsForUser(userId: number): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async getPlayers(): Promise<Player[]> {
    return await db.select().from(players);
  }

  async createPlayer(player: InsertPlayer): Promise<Player> {
    const [newPlayer] = await db.insert(players).values(player).returning();
    return newPlayer;
  }

  async createPartnerRequest(request: InsertPartnerRequest): Promise<PartnerRequest> {
    const [newRequest] = await db.insert(partnerRequests).values(request).returning();
    return newRequest;
  }

  async getRequestsForUser(userId: number): Promise<PartnerRequest[]> {
    return await db.select().from(partnerRequests).where(eq(partnerRequests.receiverId, userId));
  }
}

export const storage = new DatabaseStorage();
