import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  preferredSport: text("preferred_sport"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const venues = pgTable("venues", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sportType: text("sport_type").notNull(), // badminton, futsal, table tennis, squash
  location: text("location").notNull(),
  pricePerSlot: integer("price_per_slot").notNull(),
  rating: integer("rating").default(0),
  description: text("description"),
  images: text("images").array(), // URLs to static images
  openingTime: text("opening_time").notNull(),
  closingTime: text("closing_time").notNull(),
});

export const slots = pgTable("slots", {
  id: serial("id").primaryKey(),
  venueId: integer("venue_id").notNull(),
  date: text("date").notNull(), // YYYY-MM-DD
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  price: integer("price").notNull(),
  isAvailable: boolean("is_available").default(true),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  venueId: integer("venue_id").notNull(),
  slotId: integer("slot_id").notNull(),
  status: text("status").default("confirmed"), // confirmed, pending, cancelled
  bookingDate: timestamp("booking_date").defaultNow(),
});

export const players = pgTable("players", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sport: text("sport").notNull(),
  availability: text("availability"), // e.g., "Weekends", "Evenings"
  location: text("location"),
  avatar: text("avatar"),
});

export const partnerRequests = pgTable("partner_requests", {
  id: serial("id").primaryKey(),
  senderId: integer("sender_id").notNull(), // requesting user
  receiverId: integer("receiver_id").notNull(), // target player
  status: text("status").default("pending"), // pending, accepted, rejected
  message: text("message"),
});

// === SCHEMAS ===

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertVenueSchema = createInsertSchema(venues).omit({ id: true });
export const insertSlotSchema = createInsertSchema(slots).omit({ id: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, bookingDate: true });
export const insertPlayerSchema = createInsertSchema(players).omit({ id: true });
export const insertPartnerRequestSchema = createInsertSchema(partnerRequests).omit({ id: true });

// === TYPES ===

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Venue = typeof venues.$inferSelect;
export type InsertVenue = z.infer<typeof insertVenueSchema>;

export type Slot = typeof slots.$inferSelect;
export type InsertSlot = z.infer<typeof insertSlotSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

export type Player = typeof players.$inferSelect;
export type InsertPlayer = z.infer<typeof insertPlayerSchema>;

export type PartnerRequest = typeof partnerRequests.$inferSelect;
export type InsertPartnerRequest = z.infer<typeof insertPartnerRequestSchema>;
