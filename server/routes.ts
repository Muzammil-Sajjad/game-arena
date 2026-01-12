import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingVenues = await storage.getVenues();
  if (existingVenues.length === 0) {
    // Seed Venues
    const v1 = await storage.createVenue({
      name: "Smash Arena",
      sportType: "Badminton",
      location: "Lahore, Pakistan",
      pricePerSlot: 1500,
      rating: 5,
      description: "Professional grade badminton courts with wooden flooring.",
      openingTime: "09:00",
      closingTime: "22:00",
      images: ["https://images.unsplash.com/photo-1626224583764-84786071967f?auto=format&fit=crop&q=80&w=1000"]
    });

    const v2 = await storage.createVenue({
      name: "Kickoff Futsal",
      sportType: "Futsal",
      location: "Karachi, Pakistan",
      pricePerSlot: 3000,
      rating: 4,
      description: "Outdoor futsal turf with floodlights.",
      openingTime: "16:00",
      closingTime: "24:00",
      images: ["https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1000"]
    });

    // Seed Slots
    await storage.createSlot({
      venueId: v1.id,
      date: "2024-02-01",
      startTime: "18:00",
      endTime: "19:00",
      price: 1500,
      isAvailable: true
    });
    await storage.createSlot({
      venueId: v1.id,
      date: "2024-02-01",
      startTime: "19:00",
      endTime: "20:00",
      price: 1500,
      isAvailable: true
    });

    // Seed Players
    await storage.createPlayer({
      name: "Ali Khan",
      sport: "Badminton",
      availability: "Weekends 6-9 PM",
      location: "Lahore",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ali"
    });
    await storage.createPlayer({
      name: "Sara Ahmed",
      sport: "Futsal",
      availability: "Fridays",
      location: "Karachi",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  seedDatabase().catch(console.error);

  // Venues
  app.get(api.venues.list.path, async (req, res) => {
    const venues = await storage.getVenues();
    res.json(venues);
  });

  app.get(api.venues.get.path, async (req, res) => {
    const venue = await storage.getVenue(Number(req.params.id));
    if (!venue) return res.status(404).json({ message: "Venue not found" });
    res.json(venue);
  });

  app.get(api.venues.slots.path, async (req, res) => {
    const slots = await storage.getSlotsForVenue(Number(req.params.id));
    res.json(slots);
  });

  // Players
  app.get(api.players.list.path, async (req, res) => {
    const players = await storage.getPlayers();
    res.json(players);
  });

  // Bookings
  app.post(api.bookings.create.path, async (req, res) => {
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get(api.bookings.list.path, async (req, res) => {
    // For demo, return all bookings or filter by dummy user ID
    const bookings = await storage.getBookingsForUser(1); // Mock user ID 1
    res.json(bookings);
  });

  // Requests
  app.post(api.requests.create.path, async (req, res) => {
    try {
      const input = api.requests.create.input.parse(req.body);
      const request = await storage.createPartnerRequest(input);
      res.status(201).json(request);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get(api.requests.list.path, async (req, res) => {
    // For demo, return all requests for dummy user ID 1
    const requests = await storage.getRequestsForUser(1);
    res.json(requests);
  });

  // Auth (Mock)
  app.post(api.users.login.path, async (req, res) => {
    const { email, password } = req.body;
    const user = await storage.getUserByEmail(email);
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json(user);
  });

  app.post(api.users.create.path, async (req, res) => {
    try {
      const input = api.users.create.input.parse(req.body);
      const user = await storage.createUser(input);
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  return httpServer;
}
