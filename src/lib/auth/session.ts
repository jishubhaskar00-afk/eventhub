import { cookies, headers } from "next/headers";
import { verifyToken } from "./jwt";
import { SessionUser, UserRole } from "@/types";

export const AUTH_COOKIE_NAME = "eventhub_session";

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (token) {
      const user = verifyToken(token);
      if (user) return user;
    }

    // Also support Authorization Bearer header
    const headerList = await headers();
    const authHeader = headerList.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const bearerToken = authHeader.substring(7);
      const user = verifyToken(bearerToken);
      if (user) return user;
    }

    return null;
  } catch (error) {
    return null;
  }
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<SessionUser> {
  const user = await requireUser();
  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden: Insufficient privileges");
  }
  return user;
}
