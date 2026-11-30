import jwt from "jsonwebtoken";
import { SessionUser } from "@/types";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || "eventhub-super-secret-jwt-key-32chars-min-2026";

export function signToken(user: SessionUser, expiresIn: string = "7d"): string {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      image: user.image,
    },
    JWT_SECRET,
    { expiresIn: expiresIn as jwt.SignOptions["expiresIn"] }
  );
}

export function verifyToken(token: string): SessionUser | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as SessionUser;
    return decoded;
  } catch (error) {
    return null;
  }
}
