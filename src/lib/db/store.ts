import { prisma } from "./prisma";
import {
  INITIAL_CATEGORIES,
  INITIAL_EVENTS,
  INITIAL_USERS,
  INITIAL_VENUES,
} from "./seed-data";
import {
  BookingDetails,
  BookingStatus,
  EventItem,
  PaymentStatus,
  SessionUser,
  TicketItem,
  TicketStatus,
  UserRole,
} from "@/types";
import { generateTicketSecurity, hashToken } from "../qr/generator";
import { computeTokenHash, parseQrPayload } from "../qr/verifier";

// Resilient In-Memory State for Local Zero-Config Runs
let memoryUsers = [...INITIAL_USERS];
let memoryEvents = JSON.parse(JSON.stringify(INITIAL_EVENTS)) as EventItem[];
let memoryBookings: BookingDetails[] = [];
let memoryTickets: TicketItem[] = [];
let memoryCheckIns: any[] = [];
let memoryPayments: any[] = [];

let isPrismaOnline: boolean | null = null;

async function checkPrisma(): Promise<boolean> {
  if (isPrismaOnline !== null) return isPrismaOnline;
  try {
    await prisma.$queryRaw`SELECT 1`;
    isPrismaOnline = true;
    return true;
  } catch (error) {
    isPrismaOnline = false;
    return false;
  }
}

export const dbService = {
  // --- USERS & AUTH ---
  async getUserByEmail(email: string) {
    const hasDb = await checkPrisma();
    if (hasDb) {
      try {
        return await prisma.user.findUnique({
          where: { email },
          include: { organizerProfile: true },
        });
      } catch {}
    }
    const user = memoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    return user || null;
  },

  async getUserById(id: string) {
    const hasDb = await checkPrisma();
    if (hasDb) {
      try {
        return await prisma.user.findUnique({
          where: { id },
          include: { organizerProfile: true },
        });
      } catch {}
    }
    const user = memoryUsers.find((u) => u.id === id);
    return user || null;
  },

  async createUser(data: {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    phone?: string;
    organizationName?: string;
  }) {
    const hasDb = await checkPrisma();
    if (hasDb) {
      try {
        return await prisma.user.create({
          data: {
            name: data.name,
            email: data.email,
            passwordHash: data.passwordHash,
            role: data.role,
            phone: data.phone,
            organizerProfile:
              data.role === "ORGANIZER" && data.organizationName
                ? {
                    create: {
                      organizationName: data.organizationName,
                    },
                  }
                : undefined,
          },
        });
      } catch {}
    }

    const newUser = {
      id: `usr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: data.name,
      email: data.email,
      role: data.role,
      passwordHash: data.passwordHash,
      phone: data.phone || null,
      organization:
        data.role === "ORGANIZER"
          ? {
              organizationName: data.organizationName || `${data.name} Events`,
              bio: "",
              isVerified: false,
            }
          : undefined,
    };
    memoryUsers.push(newUser as any);
    return newUser;
  },

  // --- CATEGORIES ---
  async getCategories() {
    return INITIAL_CATEGORIES;
  },

  // --- EVENTS & DISCOVERY ---
  async getEvents(params?: {
    search?: string;
    category?: string;
    city?: string;
    format?: string;
    priceType?: "all" | "free" | "paid";
    sortBy?: "upcoming" | "popularity" | "newest" | "price-asc" | "price-desc";
    organizerId?: string;
    status?: string;
    limit?: number;
  }): Promise<EventItem[]> {
    let events = [...memoryEvents];

    if (params?.organizerId) {
      events = events.filter((e) => e.organizerId === params.organizerId);
    }

    if (params?.status) {
      events = events.filter((e) => e.status === params.status);
    } else if (!params?.organizerId) {
      // Default public discovery only shows published
      events = events.filter((e) => e.status === "PUBLISHED");
    }

    if (params?.category && params.category !== "all") {
      events = events.filter(
        (e) =>
          e.categoryId.toLowerCase() === params.category!.toLowerCase() ||
          e.categoryName?.toLowerCase() === params.category!.toLowerCase()
      );
    }

    if (params?.city && params.city !== "all") {
      events = events.filter(
        (e) => e.venue?.city.toLowerCase() === params.city!.toLowerCase()
      );
    }

    if (params?.format && params.format !== "all") {
      events = events.filter((e) => e.format === params.format);
    }

    if (params?.priceType === "free") {
      events = events.filter((e) => e.minPrice === 0);
    } else if (params?.priceType === "paid") {
      events = events.filter((e) => e.minPrice > 0);
    }

    if (params?.search) {
      const q = params.search.toLowerCase();
      events = events.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.venue?.name.toLowerCase().includes(q) ||
          e.venue?.city.toLowerCase().includes(q) ||
          e.categoryName?.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (params?.sortBy === "popularity") {
      events.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    } else if (params?.sortBy === "price-asc") {
      events.sort((a, b) => a.minPrice - b.minPrice);
    } else if (params?.sortBy === "price-desc") {
      events.sort((a, b) => b.minPrice - a.minPrice);
    } else {
      // Default: upcoming start time
      events.sort(
        (a, b) =>
          new Date(a.startDateTime).getTime() - new Date(b.startDateTime).getTime()
      );
    }

    if (params?.limit) {
      events = events.slice(0, params.limit);
    }

    return events;
  },

  async getEventByIdOrSlug(idOrSlug: string): Promise<EventItem | null> {
    const event = memoryEvents.find(
      (e) => e.id === idOrSlug || e.slug === idOrSlug
    );
    return event || null;
  },

  async createEvent(eventData: any, organizerUser: SessionUser): Promise<EventItem> {
    const slug =
      eventData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") +
      "-" +
      Math.random().toString(36).substring(2, 6);

    const category = INITIAL_CATEGORIES.find((c) => c.id === eventData.categoryId);

    const ticketTypes = eventData.ticketTypes.map((tt: any, index: number) => ({
      id: `tt-${Date.now()}-${index}`,
      tier: tt.tier || "REGULAR",
      name: tt.name,
      description: tt.description || null,
      price: Number(tt.price) || 0,
      availableQuantity: Number(tt.totalQuantity),
      totalQuantity: Number(tt.totalQuantity),
      minPerOrder: Number(tt.minPerOrder) || 1,
      maxPerOrder: Number(tt.maxPerOrder) || 10,
      status: "ACTIVE" as const,
    }));

    const prices = ticketTypes.map((t: any) => t.price);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 0;

    const newEvent: EventItem = {
      id: `evt-${Date.now()}`,
      title: eventData.title,
      slug,
      description: eventData.description,
      shortDescription: eventData.shortDescription || null,
      bannerImage:
        eventData.bannerImage ||
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
      format: eventData.format || "OFFLINE",
      onlineUrl: eventData.onlineUrl || null,
      capacity: Number(eventData.capacity) || 100,
      status: eventData.isDraft ? "DRAFT" : "PUBLISHED",
      isFeatured: false,
      categoryId: eventData.categoryId,
      categoryName: category?.name || "General",
      venue:
        eventData.venueName && eventData.venueCity
          ? {
              id: `vnu-${Date.now()}`,
              name: eventData.venueName,
              address: eventData.venueAddress || eventData.venueName,
              city: eventData.venueCity,
              state: eventData.venueState || null,
            }
          : null,
      organizer: {
        id: organizerUser.id,
        name: organizerUser.name,
        email: organizerUser.email,
        image: organizerUser.image,
      },
      startDateTime: eventData.startDateTime,
      endDateTime: eventData.endDateTime,
      minPrice,
      maxPrice,
      ticketTypes,
    };

    memoryEvents.unshift(newEvent);
    return newEvent;
  },

  async updateEventStatus(eventId: string, status: "PUBLISHED" | "DRAFT" | "CANCELLED"): Promise<EventItem | null> {
    const event = memoryEvents.find((e) => e.id === eventId);
    if (!event) return null;
    event.status = status;
    return event;
  },

  // --- BOOKING & TICKETING ENGINE ---
  async createBooking(params: {
    userId: string;
    eventId: string;
    items: { ticketTypeId: string; quantity: number }[];
    attendees: { name: string; email: string; phone?: string; ticketTypeId: string }[];
  }): Promise<{ booking: BookingDetails; requiresPayment: boolean }> {
    const event = memoryEvents.find((e) => e.id === params.eventId);
    if (!event) throw new Error("Event not found");

    // Calculate total & verify availability
    let totalAmount = 0;
    const bookingItemsSummary: {
      ticketTypeName: string;
      quantity: number;
      unitPrice: number;
      totalPrice: number;
    }[] = [];

    for (const item of params.items) {
      const ticketType = event.ticketTypes.find((t) => t.id === item.ticketTypeId);
      if (!ticketType) throw new Error(`Invalid ticket type: ${item.ticketTypeId}`);

      if (ticketType.availableQuantity < item.quantity) {
        throw new Error(`Insufficient tickets available for ${ticketType.name}`);
      }

      const itemTotal = ticketType.price * item.quantity;
      totalAmount += itemTotal;

      bookingItemsSummary.push({
        ticketTypeName: ticketType.name,
        quantity: item.quantity,
        unitPrice: ticketType.price,
        totalPrice: itemTotal,
      });

      // Safely reserve/decrement ticket inventory
      ticketType.availableQuantity -= item.quantity;
      if (ticketType.availableQuantity === 0) {
        ticketType.status = "SOLD_OUT";
      }
    }

    const bookingRef = `EH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const bookingId = `bkg-${Date.now()}`;
    const requiresPayment = totalAmount > 0;
    const initialStatus: BookingStatus = requiresPayment ? "PENDING" : "CONFIRMED";

    // Generate Tickets
    const generatedTickets: TicketItem[] = [];
    for (const att of params.attendees) {
      const tt = event.ticketTypes.find((t) => t.id === att.ticketTypeId);
      const sec = await generateTicketSecurity({
        eventId: event.id,
        ticketTypeId: att.ticketTypeId,
        attendeeEmail: att.email,
      });

      const ticket: TicketItem = {
        id: `tkt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        ticketNumber: sec.ticketNumber,
        verificationToken: sec.verificationToken,
        bookingId,
        eventTitle: event.title,
        ticketTier: tt?.tier || "REGULAR",
        ticketName: tt?.name || "General Pass",
        attendeeName: att.name,
        attendeeEmail: att.email,
        qrCodeData: sec.qrCodeDataUrl,
        status: requiresPayment ? "ACTIVE" : "ACTIVE",
        eventDate: event.startDateTime,
        venueName: event.venue?.name || "Online Event",
      };

      generatedTickets.push(ticket);
      memoryTickets.push(ticket);
    }

    const bookingDetails: BookingDetails = {
      id: bookingId,
      bookingReference: bookingRef,
      eventId: event.id,
      eventTitle: event.title,
      eventBanner: event.bannerImage,
      startDateTime: event.startDateTime,
      endDateTime: event.endDateTime,
      venueName: event.venue?.name || "Online Stream",
      venueAddress: event.venue?.address || "",
      totalAmount,
      currency: "INR",
      status: initialStatus,
      createdAt: new Date().toISOString(),
      items: bookingItemsSummary,
      tickets: generatedTickets,
    };

    memoryBookings.unshift(bookingDetails);

    return {
      booking: bookingDetails,
      requiresPayment,
    };
  },

  async confirmBookingPayment(params: {
    bookingId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) {
    const booking = memoryBookings.find((b) => b.id === params.bookingId);
    if (!booking) throw new Error("Booking not found");

    booking.status = "CONFIRMED";

    // Record Payment
    memoryPayments.push({
      id: `pay-${Date.now()}`,
      bookingId: booking.id,
      razorpayOrderId: params.razorpayOrderId,
      razorpayPaymentId: params.razorpayPaymentId,
      razorpaySignature: params.razorpaySignature,
      amount: booking.totalAmount,
      currency: booking.currency,
      status: "SUCCESS" as PaymentStatus,
      createdAt: new Date().toISOString(),
    });

    return booking;
  },

  async getBookingsByUser(userId: string) {
    return memoryBookings;
  },

  async getBookingById(id: string) {
    const booking = memoryBookings.find((b) => b.id === id || b.bookingReference === id);
    return booking || null;
  },

  async getTicketById(id: string) {
    const ticket = memoryTickets.find((t) => t.id === id || t.ticketNumber === id);
    return ticket || null;
  },

  // --- CHECK-IN & VALIDATION ENGINE ---
  async validateAndCheckInTicket(params: {
    rawPayload: string;
    scannedByUserId: string;
    expectedEventId?: string;
  }) {
    const parsed = parseQrPayload(params.rawPayload);
    const token = parsed.token;

    // Search ticket by verificationToken or ticketNumber
    const ticket = memoryTickets.find(
      (t) =>
        t.verificationToken === token ||
        t.ticketNumber === token ||
        (parsed.ticketNumber && t.ticketNumber === parsed.ticketNumber)
    );

    if (!ticket) {
      return {
        valid: false,
        code: "NOT_FOUND",
        message: "Invalid ticket QR code. No matching ticket found in system.",
      };
    }

    if (ticket.status === "USED") {
      return {
        valid: false,
        code: "ALREADY_USED",
        message: `Ticket already used and scanned at ${new Date(ticket.checkedInAt || "").toLocaleTimeString()}`,
        ticket,
      };
    }

    if (ticket.status === "CANCELLED") {
      return {
        valid: false,
        code: "CANCELLED",
        message: "This booking was cancelled. Ticket is no longer valid.",
        ticket,
      };
    }

    // Mark as checked in
    ticket.status = "USED";
    ticket.checkedInAt = new Date().toISOString();

    const checkInRecord = {
      id: `chk-${Date.now()}`,
      ticketId: ticket.id,
      ticketNumber: ticket.ticketNumber,
      attendeeName: ticket.attendeeName,
      scannedByUserId: params.scannedByUserId,
      scannedAt: ticket.checkedInAt,
    };
    memoryCheckIns.unshift(checkInRecord);

    return {
      valid: true,
      code: "SUCCESS",
      message: `Verified! Welcome, ${ticket.attendeeName}!`,
      ticket,
      checkInRecord,
    };
  },

  // --- ANALYTICS & STATS ---
  async getOrganizerStats(organizerId: string) {
    const events = memoryEvents.filter((e) => e.organizerId === organizerId);
    const published = events.filter((e) => e.status === "PUBLISHED");

    let totalSoldTickets = 0;
    let totalRevenue = 0;

    events.forEach((ev) => {
      ev.ticketTypes.forEach((tt) => {
        const sold = tt.totalQuantity - tt.availableQuantity;
        totalSoldTickets += sold;
        totalRevenue += sold * tt.price;
      });
    });

    const recentBookings = memoryBookings.slice(0, 5);

    return {
      totalEvents: events.length,
      publishedEvents: published.length,
      totalTicketsSold: totalSoldTickets,
      totalRevenue,
      attendeeCount: memoryTickets.length,
      recentBookings,
    };
  },

  async getAdminStats() {
    let totalPlatformRevenue = 0;
    let totalTicketsSold = 0;

    memoryEvents.forEach((ev) => {
      ev.ticketTypes.forEach((tt) => {
        const sold = tt.totalQuantity - tt.availableQuantity;
        totalTicketsSold += sold;
        totalPlatformRevenue += sold * tt.price;
      });
    });

    return {
      totalUsers: memoryUsers.length,
      totalOrganizers: memoryUsers.filter((u) => u.role === "ORGANIZER").length,
      totalEvents: memoryEvents.length,
      publishedEvents: memoryEvents.filter((e) => e.status === "PUBLISHED").length,
      pendingApprovals: memoryEvents.filter((e) => e.status === "PENDING_APPROVAL").length,
      totalBookings: memoryBookings.length,
      totalPlatformRevenue,
      totalTicketsSold,
    };
  },
};
