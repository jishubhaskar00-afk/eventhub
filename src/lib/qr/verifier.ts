import crypto from "crypto";

export interface ParsedQrPayload {
  token: string;
  ticketNumber?: string;
  eventId?: string;
}

export function parseQrPayload(rawInput: string): ParsedQrPayload {
  const trimmed = rawInput.trim();

  // If JSON encoded payload from scanner
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed);
      return {
        token: parsed.tk || parsed.token || trimmed,
        ticketNumber: parsed.num || parsed.ticketNumber,
        eventId: parsed.eid || parsed.eventId,
      };
    } catch {
      // Fallback
    }
  }

  // Raw token or ticket number
  return {
    token: trimmed,
  };
}

export function computeTokenHash(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}
