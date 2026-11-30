import { NextResponse } from "next/server";
import { createBookingSchema } from "@/lib/validation/booking";
import { dbService } from "@/lib/db/store";
import { getCurrentUser } from "@/lib/auth/session";
import { createRazorpayOrder } from "@/lib/payments/razorpay";
import { sendEmail } from "@/lib/email/mailer";
import { getBookingConfirmationTemplate } from "@/lib/email/templates";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const validatedData = createBookingSchema.parse(body);

    const userId = user ? user.id : "usr-guest-checkout";

    // Create booking and reserve ticket inventory
    const { booking, requiresPayment } = await dbService.createBooking({
      userId,
      eventId: validatedData.eventId,
      items: validatedData.items,
      attendees: validatedData.attendees,
    });

    if (requiresPayment) {
      // Create Razorpay Order
      const order = await createRazorpayOrder({
        amount: booking.totalAmount,
        currency: booking.currency,
        receipt: booking.bookingReference,
        notes: {
          bookingId: booking.id,
          eventId: booking.eventId,
        },
      });

      return NextResponse.json({
        success: true,
        requiresPayment: true,
        booking,
        razorpayOrder: {
          id: order.id,
          amount: order.amount,
          currency: order.currency,
          keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_1DP5mmOlF5G5ag",
        },
      });
    }

    // Free Ticket confirmation
    const primaryAttendee = validatedData.attendees[0];
    if (primaryAttendee && primaryAttendee.email) {
      const emailHtml = getBookingConfirmationTemplate({
        attendeeName: primaryAttendee.name,
        eventTitle: booking.eventTitle,
        bookingReference: booking.bookingReference,
        eventDate: new Date(booking.startDateTime).toLocaleDateString("en-IN", {
          dateStyle: "full",
        }),
        venueName: booking.venueName || "Online Stream",
        ticketCount: booking.tickets.length,
        totalAmount: booking.totalAmount,
        ticketUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/bookings`,
      });

      // Send asynchronously without blocking response
      sendEmail({
        to: primaryAttendee.email,
        subject: `Your Tickets for ${booking.eventTitle} (#${booking.bookingReference})`,
        html: emailHtml,
      });
    }

    return NextResponse.json({
      success: true,
      requiresPayment: false,
      booking,
    });
  } catch (error: any) {
    console.error("Booking creation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process booking" },
      { status: 400 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await dbService.getBookingsByUser(user.id);
    return NextResponse.json({ bookings });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
