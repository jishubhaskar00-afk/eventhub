import { z } from "zod";

export const ticketTypeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Ticket name is required"),
  tier: z.enum(["FREE", "REGULAR", "VIP", "EARLY_BIRD", "PREMIUM"]).default("REGULAR"),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be 0 or greater"),
  totalQuantity: z.coerce.number().int().min(1, "Total quantity must be at least 1"),
  minPerOrder: z.coerce.number().int().min(1).default(1),
  maxPerOrder: z.coerce.number().int().min(1).default(10),
  salesStart: z.string().optional().nullable(),
  salesEnd: z.string().optional().nullable(),
});

export const eventSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  shortDescription: z.string().max(250, "Short description maximum 250 characters").optional(),
  categoryId: z.string().min(1, "Category is required"),
  format: z.enum(["ONLINE", "OFFLINE", "HYBRID"]).default("OFFLINE"),
  bannerImage: z.string().url("Valid banner image URL required").optional().or(z.literal("")),
  onlineUrl: z.string().url("Valid meeting/stream URL").optional().or(z.literal("")),
  capacity: z.coerce.number().int().min(1, "Capacity must be at least 1"),
  startDateTime: z.string().min(1, "Start date and time required"),
  endDateTime: z.string().min(1, "End date and time required"),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  venueCity: z.string().optional(),
  venueState: z.string().optional(),
  ticketTypes: z.array(ticketTypeSchema).min(1, "At least one ticket tier is required"),
  isDraft: z.boolean().default(false),
});

export type EventInput = z.infer<typeof eventSchema>;
export type TicketTypeInput = z.infer<typeof ticketTypeSchema>;
