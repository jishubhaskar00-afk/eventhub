export function getBookingConfirmationTemplate(params: {
  attendeeName: string;
  eventTitle: string;
  bookingReference: string;
  eventDate: string;
  venueName: string;
  ticketCount: number;
  totalAmount: number;
  ticketUrl: string;
}) {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 32px 24px; text-align: center; color: white; }
        .content { padding: 32px 24px; }
        .details-card { background: #f1f5f9; border-radius: 8px; padding: 20px; margin: 24px 0; }
        .btn { display: inline-block; background: #4f46e5; color: #ffffff !important; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; text-align: center; }
        .footer { padding: 24px; text-align: center; font-size: 13px; color: #64748b; background: #f8fafc; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0; font-size: 26px;">🎉 Booking Confirmed!</h1>
          <p style="margin: 8px 0 0 0; opacity: 0.9;">Your tickets for ${params.eventTitle} are ready</p>
        </div>
        <div class="content">
          <p>Hi <strong>${params.attendeeName}</strong>,</p>
          <p>Thank you for choosing EventHub. Your booking reference is <strong style="color: #4f46e5;">#${params.bookingReference}</strong>.</p>
          
          <div class="details-card">
            <h3 style="margin-top: 0; color: #0f172a;">Event Details</h3>
            <p style="margin: 6px 0;"><strong>Event:</strong> ${params.eventTitle}</p>
            <p style="margin: 6px 0;"><strong>Date & Time:</strong> ${params.eventDate}</p>
            <p style="margin: 6px 0;"><strong>Venue:</strong> ${params.venueName}</p>
            <p style="margin: 6px 0;"><strong>Tickets:</strong> ${params.ticketCount}</p>
            <p style="margin: 6px 0;"><strong>Total Paid:</strong> ₹${params.totalAmount.toLocaleString("en-IN")}</p>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${params.ticketUrl}" class="btn">View & Download QR Tickets</a>
          </div>

          <p style="font-size: 14px; color: #64748b;">Please present the digital QR code from your ticket at the entrance. Each QR code is scanned and verified at check-in.</p>
        </div>
        <div class="footer">
          <p>© 2026 EventHub Inc. All rights reserved.</p>
          <p>Need help? Visit our Help Center or contact support@eventhub.com</p>
        </div>
      </div>
    </body>
  </html>
  `;
}

export function getPasswordResetTemplate(params: {
  name: string;
  resetUrl: string;
}) {
  return `
  <!DOCTYPE html>
  <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: sans-serif; background: #f8fafc; padding: 20px;">
      <div style="max-width: 500px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Reset Your EventHub Password</h2>
        <p>Hello ${params.name},</p>
        <p>You recently requested to reset your password. Click the link below to set a new password. This link is valid for 1 hour.</p>
        <p style="margin: 25px 0;"><a href="${params.resetUrl}" style="background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a></p>
        <p style="color: #64748b; font-size: 13px;">If you did not request this, please ignore this email.</p>
      </div>
    </body>
  </html>
  `;
}
