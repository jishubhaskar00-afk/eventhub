import { NextResponse } from "next/server";
import { validateTicketSchema } from "@/lib/validation/booking";
import { dbService } from "@/lib/db/store";
import { getCurrentUser } from "@/lib/auth/session";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "ORGANIZER" && user.role !== "ADMIN")) {
      return NextResponse.json(
        { error: "Unauthorized: Only event staff and organizers can scan & validate tickets" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { token, eventId } = validateTicketSchema.parse(body);

    const result = await dbService.validateAndCheckInTicket({
      rawPayload: token,
      scannedByUserId: user.id,
      expectedEventId: eventId,
    });

    if (!result.valid) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Ticket validation error:", error);
    return NextResponse.json(
      { error: error.message || "Ticket validation failed" },
      { status: 400 }
    );
  }
}
