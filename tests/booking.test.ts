import { describe, it, expect } from "vitest";
import { verifyRazorpaySignature } from "../src/lib/payments/razorpay";
import { dbService } from "../src/lib/db/store";
import crypto from "crypto";

describe("Booking & Payment Verification Engine", () => {
  it("should verify valid HMAC SHA-256 Razorpay signatures", () => {
    const orderId = "order_9A33XWu170gUtm";
    const paymentId = "pay_29Ae07HxOfLQ4h";
    const secret = process.env.RAZORPAY_KEY_SECRET || "sQeYk7x6V8Y5n3H9c2L1M0pQ";

    const validSignature = crypto
      .createHmac("sha256", secret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    const isValid = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature: validSignature,
    });

    expect(isValid).toBe(true);

    const isInvalid = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature: "tampered_invalid_signature_xyz",
    });

    expect(isInvalid).toBe(false);
  });

  it("should process free booking without requiring payment", async () => {
    const events = await dbService.getEvents();
    const event = events.find((e) => e.ticketTypes.some((t) => t.price === 0));
    expect(event).toBeDefined();

    const freeTicketType = event!.ticketTypes.find((t) => t.price === 0)!;

    const result = await dbService.createBooking({
      userId: "usr-test-1",
      eventId: event!.id,
      items: [{ ticketTypeId: freeTicketType.id, quantity: 1 }],
      attendees: [
        {
          name: "Test Attendee",
          email: "attendee@test.com",
          ticketTypeId: freeTicketType.id,
        },
      ],
    });

    expect(result.requiresPayment).toBe(false);
    expect(result.booking.status).toBe("CONFIRMED");
    expect(result.booking.tickets.length).toBe(1);
    expect(result.booking.tickets[0].qrCodeData).toBeDefined();
  });

  it("should validate ticket check-in and prevent duplicate check-ins", async () => {
    const events = await dbService.getEvents();
    const event = events[0];
    const tt = event.ticketTypes[0];

    const { booking } = await dbService.createBooking({
      userId: "usr-test-2",
      eventId: event.id,
      items: [{ ticketTypeId: tt.id, quantity: 1 }],
      attendees: [
        {
          name: "Checkin Attendee",
          email: "checkin@test.com",
          ticketTypeId: tt.id,
        },
      ],
    });

    const ticket = booking.tickets[0];

    // First scan: should succeed
    const firstCheckIn = await dbService.validateAndCheckInTicket({
      rawPayload: ticket.verificationToken,
      scannedByUserId: "usr-org-1",
    });

    expect(firstCheckIn.valid).toBe(true);
    expect(firstCheckIn.ticket?.status).toBe("USED");

    // Duplicate scan: should reject
    const duplicateCheckIn = await dbService.validateAndCheckInTicket({
      rawPayload: ticket.verificationToken,
      scannedByUserId: "usr-org-1",
    });

    expect(duplicateCheckIn.valid).toBe(false);
    expect(duplicateCheckIn.code).toBe("ALREADY_USED");
  });
});
