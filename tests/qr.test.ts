import { describe, it, expect } from "vitest";
import { generateTicketSecurity, hashToken } from "../src/lib/qr/generator";
import { parseQrPayload, computeTokenHash } from "../src/lib/qr/verifier";

describe("Digital QR Ticket & Cryptography Module", () => {
  it("should generate cryptographically unique verification tokens and QR data", async () => {
    const sec1 = await generateTicketSecurity({
      eventId: "evt-test-1",
      ticketTypeId: "tt-1",
      attendeeEmail: "user1@example.com",
    });

    const sec2 = await generateTicketSecurity({
      eventId: "evt-test-1",
      ticketTypeId: "tt-1",
      attendeeEmail: "user2@example.com",
    });

    expect(sec1.ticketNumber).toMatch(/^EH-EVT-/);
    expect(sec1.verificationToken.length).toBe(64); // 32 bytes hex
    expect(sec1.tokenHash.length).toBe(64); // SHA-256 hex
    expect(sec1.qrCodeDataUrl.startsWith("data:image/png;base64,")).toBe(true);

    // Uniqueness
    expect(sec1.verificationToken).not.toBe(sec2.verificationToken);
    expect(sec1.ticketNumber).not.toBe(sec2.ticketNumber);
  });

  it("should correctly compute token hash and verify matching input", () => {
    const testToken = "5f4dcc3b5aa765d61d8327deb882cf992b95ecdac5ef92701cb1e84a21207dd2";
    const hash1 = hashToken(testToken);
    const hash2 = computeTokenHash(testToken);

    expect(hash1).toBe(hash2);
  });

  it("should parse QR JSON and raw string payloads safely", () => {
    const rawToken = "my-secret-token-123";
    const parsedRaw = parseQrPayload(rawToken);
    expect(parsedRaw.token).toBe(rawToken);

    const jsonPayload = JSON.stringify({
      tk: "token-abc-999",
      num: "EH-TECH-1234",
      eid: "evt-tech",
    });
    const parsedJson = parseQrPayload(jsonPayload);
    expect(parsedJson.token).toBe("token-abc-999");
    expect(parsedJson.ticketNumber).toBe("EH-TECH-1234");
    expect(parsedJson.eventId).toBe("evt-tech");
  });
});
