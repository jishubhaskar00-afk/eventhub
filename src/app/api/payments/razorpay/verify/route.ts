import { NextResponse } from "next/server";
import { verifyPaymentSchema } from "@/lib/validation/booking";
import { verifyRazorpaySignature } from "@/lib/payments/razorpay";
import { dbService } from "@/lib/db/store";
import { sendEmail } from "@/lib/email/mailer";
import { getBookingConfirmationTemplate } from "@/lib/email/templates";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      verifyPaymentSchema.parse(body);

    // 1. Cryptographically verify signature
    const isValid = verifyRazorpaySignature({
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
    });

    if (!isValid) {
      return NextResponse.json(
        { error: "Payment verification failed. Invalid digital signature." },
        { status: 400 }
      );
    }

    // 2. Confirm booking in database
    const confirmedBooking = await dbService.confirmBookingPayment({
      bookingId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    // 3. Send email confirmation with QR ticket link
    if (confirmedBooking.tickets.length > 0) {
      const primaryTicket = confirmedBooking.tickets[0];
      const emailHtml = getBookingConfirmationTemplate({
        attendeeName: primaryTicket.attendeeName,
        eventTitle: confirmedBooking.eventTitle,
        bookingReference: confirmedBooking.bookingReference,
        eventDate: new Date(confirmedBooking.startDateTime).toLocaleDateString("en-IN", {
          dateStyle: "full",
        }),
        venueName: confirmedBooking.venueName || "Online Stream",
        ticketCount: confirmedBooking.tickets.length,
        totalAmount: confirmedBooking.totalAmount,
        ticketUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/bookings`,
      });

      sendEmail({
        to: primaryTicket.attendeeEmail,
        subject: `Payment Successful! Tickets for ${confirmedBooking.eventTitle} (#${confirmedBooking.bookingReference})`,
        html: emailHtml,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Payment successfully verified and booking confirmed",
      booking: confirmedBooking,
    });
  } catch (error: any) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to verify payment" },
      { status: 400 }
    );
  }
}
