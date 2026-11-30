export type UserRole = "ATTENDEE" | "ORGANIZER" | "ADMIN";

export type EventFormat = "ONLINE" | "OFFLINE" | "HYBRID";

export type EventStatus = "DRAFT" | "PENDING_APPROVAL" | "PUBLISHED" | "CANCELLED";

export type TicketTier = "FREE" | "REGULAR" | "VIP" | "EARLY_BIRD" | "PREMIUM";

export type TicketSaleStatus = "ACTIVE" | "PAUSED" | "SOLD_OUT" | "EXPIRED";

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "EXPIRED";

export type TicketStatus = "ACTIVE" | "USED" | "CANCELLED" | "EXPIRED";

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string | null;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string | null;
  bannerImage?: string | null;
  format: EventFormat;
  onlineUrl?: string | null;
  capacity: number;
  status: EventStatus;
  isFeatured: boolean;
  categoryId: string;
  categoryName?: string;
  venue?: {
    id: string;
    name: string;
    address: string;
    city: string;
    state?: string | null;
  } | null;
  organizerId?: string;
  organizer: {
    id: string;
    name: string;
    organizationName?: string;
    email: string;
    image?: string | null;
  };
  startDateTime: string;
  endDateTime: string;
  minPrice: number;
  maxPrice: number;
  ticketTypes: TicketTypeItem[];
}

export interface TicketTypeItem {
  id: string;
  tier: TicketTier;
  name: string;
  description?: string | null;
  price: number;
  availableQuantity: number;
  totalQuantity: number;
  minPerOrder: number;
  maxPerOrder: number;
  salesStart?: string | null;
  salesEnd?: string | null;
  status: TicketSaleStatus;
}

export interface BookingDetails {
  id: string;
  bookingReference: string;
  eventId: string;
  eventTitle: string;
  eventBanner?: string | null;
  startDateTime: string;
  endDateTime: string;
  venueName?: string | null;
  venueAddress?: string | null;
  totalAmount: number;
  currency: string;
  status: BookingStatus;
  createdAt: string;
  items: {
    ticketTypeName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }[];
  tickets: TicketItem[];
}

export interface TicketItem {
  id: string;
  ticketNumber: string;
  verificationToken: string;
  bookingId: string;
  eventTitle: string;
  ticketTier: string;
  ticketName: string;
  attendeeName: string;
  attendeeEmail: string;
  qrCodeData: string;
  status: TicketStatus;
  eventDate: string;
  venueName?: string;
  checkedInAt?: string | null;
}
