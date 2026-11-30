import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword } from "../src/lib/auth/passwords";
import { signToken, verifyToken } from "../src/lib/auth/jwt";

describe("Authentication & Security Module", () => {
  it("should hash and verify passwords using bcrypt", async () => {
    const rawPassword = "StrongSecretPassword123";
    const hash = await hashPassword(rawPassword);

    expect(hash).not.toBe(rawPassword);
    expect(hash.startsWith("$2a$") || hash.startsWith("$2b$")).toBe(true);

    const isMatch = await verifyPassword(rawPassword, hash);
    expect(isMatch).toBe(true);

    const isWrongMatch = await verifyPassword("WrongPassword", hash);
    expect(isWrongMatch).toBe(false);
  });

  it("should sign and verify JWT session tokens", () => {
    const userPayload = {
      id: "usr-test-123",
      name: "Test User",
      email: "test@example.com",
      role: "ATTENDEE" as const,
    };

    const token = signToken(userPayload);
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");

    const decoded = verifyToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.email).toBe(userPayload.email);
    expect(decoded?.role).toBe(userPayload.role);
  });
});
