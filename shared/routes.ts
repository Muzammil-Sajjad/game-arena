import { z } from 'zod';
import { 
  insertUserSchema, 
  insertVenueSchema, 
  insertBookingSchema, 
  insertPartnerRequestSchema,
  users,
  venues,
  slots,
  bookings,
  players,
  partnerRequests
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  venues: {
    list: {
      method: 'GET' as const,
      path: '/api/venues',
      responses: {
        200: z.array(z.custom<typeof venues.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/venues/:id',
      responses: {
        200: z.custom<typeof venues.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    slots: {
      method: 'GET' as const,
      path: '/api/venues/:id/slots',
      responses: {
        200: z.array(z.custom<typeof slots.$inferSelect>()),
      },
    },
  },
  players: {
    list: {
      method: 'GET' as const,
      path: '/api/players',
      responses: {
        200: z.array(z.custom<typeof players.$inferSelect>()),
      },
    },
  },
  bookings: {
    create: {
      method: 'POST' as const,
      path: '/api/bookings',
      input: insertBookingSchema,
      responses: {
        201: z.custom<typeof bookings.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/bookings', // For user dashboard
      responses: {
        200: z.array(z.custom<typeof bookings.$inferSelect>()),
      },
    },
  },
  requests: {
    create: {
      method: 'POST' as const,
      path: '/api/requests',
      input: insertPartnerRequestSchema,
      responses: {
        201: z.custom<typeof partnerRequests.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/requests', // For user dashboard
      responses: {
        200: z.array(z.custom<typeof partnerRequests.$inferSelect>()),
      },
    },
  },
  users: {
    create: {
      method: 'POST' as const,
      path: '/api/users',
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/login',
      input: z.object({ email: z.string(), password: z.string() }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.object({ message: z.string() }),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
