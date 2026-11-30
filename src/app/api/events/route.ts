import { NextResponse } from "next/server";
import { dbService } from "@/lib/db/store";
import { eventSchema } from "@/lib/validation/event";
import { getCurrentUser, requireRole } from "@/lib/auth/session";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || undefined;
    const category = searchParams.get("category") || undefined;
    const city = searchParams.get("city") || undefined;
    const format = searchParams.get("format") || undefined;
    const priceType = (searchParams.get("priceType") as any) || undefined;
    const sortBy = (searchParams.get("sortBy") as any) || undefined;
    const organizerId = searchParams.get("organizerId") || undefined;
    const status = searchParams.get("status") || undefined;
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : undefined;

    const events = await dbService.getEvents({
      search,
      category,
      city,
      format,
      priceType,
      sortBy,
      organizerId,
      status,
      limit,
    });

    const categories = await dbService.getCategories();

    return NextResponse.json({
      events,
      categories,
      count: events.length,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch events" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "ORGANIZER" && user.role !== "ADMIN")) {
      return NextResponse.json(
        { error: "Unauthorized: Only organizers and administrators can create events" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const validatedData = eventSchema.parse(body);

    const newEvent = await dbService.createEvent(validatedData, user);

    return NextResponse.json(
      { success: true, event: newEvent },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create event error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create event" },
      { status: 400 }
    );
  }
}
