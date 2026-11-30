import crypto from "crypto";
import QRCode from "qrcode";

export interface GeneratedTicketSecurity {
  ticketNumber: string;
  verificationToken: string;
  tokenHash: string;
  qrCodeDataUrl: string;
}

export async function generateTicketSecurity(params: {
  eventId: string;
  ticketTypeId: string;
  attendeeEmail: string;
}): Promise<GeneratedTicketSecurity> {
  // Generate random human-readable ticket number: EH-XXXXX-XXXXX
  const randomSuffix = crypto.randomBytes(4).toString("hex").toUpperCase();
  const ticketNumber = `EH-${params.eventId.substring(0, 4).toUpperCase()}-${randomSuffix}`;

  // Generate 256-bit cryptographically secure verification token
  const verificationToken = crypto.randomBytes(32).toString("hex");

  // Generate SHA-256 hash of the token
  const tokenHash = crypto.createHash("sha256").update(verificationToken).digest("hex");

  // Construct QR Payload
  const qrPayload = JSON.stringify({
    tk: verificationToken,
    num: ticketNumber,
    eid: params.eventId,
  });

  // Generate high-quality QR code data URL
  const qrCodeDataUrl = await QRCode.toDataURL(qrPayload, {
    errorCorrectionLevel: "H",
    margin: 2,
    scale: 8,
    color: {
      dark: "#1e1b4b", // Deep indigo
      light: "#ffffff",
    },
  });

  return {
    ticketNumber,
    verificationToken,
    tokenHash,
    qrCodeDataUrl,
  };
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}
