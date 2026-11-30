import { z } from "zod";

export const attendeeItemSchema = z.object({
  name: z.string().min(2, "Attendee full name is required"),
  email: z.string().email("Valid attendee email is required"),
  phone: z.string().optional(),
  ticketTypeId: z.string().min(1, "Ticket type ID is required"),
});

export const bookingItemInputSchema = z.object({
  ticketTypeId: z.string().min(1, "Ticket type ID is required"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
});

export const createBookingSchema = z.object({
  eventId: z.string().min(1, "Event ID is required"),
  items: z.array(bookingItemInputSchema).min(1, "Select at least 1 ticket"),
  attendees: z.array(attendeeItemSchema).min(1, "Attendee details required"),
});

export const verifyPaymentSchema = z.object({
  bookingId: z.string().min(1, "Booking ID is required"),
  razorpayOrderId: z.string().min(1, "Razorpay Order ID is required"),
  razorpayPaymentId: z.string().min(1, "Razorpay Payment ID is required"),
  razorpaySignature: z.string().min(1, "Razorpay Signature is required"),
});

export const validateTicketSchema = z.object({
  token: z.string().min(1, "Ticket verification token or QR payload is required"),
  eventId: z.string().optional(),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;
export type ValidateTicketInput = z.infer<typeof validateTicketSchema>;
