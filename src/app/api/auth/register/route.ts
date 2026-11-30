import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation/auth";
import { hashPassword } from "@/lib/auth/passwords";
import { dbService } from "@/lib/db/store";
import { signToken } from "@/lib/auth/jwt";
import { AUTH_COOKIE_NAME } from "@/lib/auth/session";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = registerSchema.parse(body);

    const existingUser = await dbService.getUserByEmail(validatedData.email);
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email address already exists" },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(validatedData.password);

    const newUser = await dbService.createUser({
      name: validatedData.name,
      email: validatedData.email,
      passwordHash,
      role: validatedData.role,
      organizationName: validatedData.organizationName,
    });

    const token = signToken({
      id: newUser.id,
      name: newUser.name || "User",
      email: newUser.email,
      role: newUser.role,
      image: (newUser as any).image,
    });

    const response = NextResponse.json({
      success: true,
      message: "Registration successful",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to register user" },
      { status: 400 }
    );
  }
}
