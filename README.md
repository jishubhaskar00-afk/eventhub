# EventHub — Online Event Management & Digital QR Ticketing SaaS Platform

EventHub is a modern, enterprise-grade Online Event Management Platform built with **Next.js (App Router)**, **React**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **Tailwind CSS**, **Razorpay Payment Gateway**, and **Tamper-proof Digital QR Ticketing**.

Designed with inspiration from Eventbrite and Luma, EventHub delivers an end-to-end event discovery, registration, payment, QR entrance turnstile check-in, and organizer analytics platform.

---

## 🌟 Key Features

### 1. Public Event Discovery
- **High-Converting Landing Page**: Modern visual hierarchy, category pills, featured experiences, how it works, and testimonials.
- **Dedicated Discovery Hub (`/events`)**: Instant search by keywords, multi-city filtering (Bangalore, Mumbai, New Delhi, Hyderabad, Pune), category filters, price toggles (Free vs Paid), format filters (In-Person vs Virtual Stream), and multiple sorting modes.
- **Rich Event Pages (`/events/[id]`)**: Full speaker agendas, venue details, organizer profiles, and interactive multi-tier ticket selection.

### 2. Multi-Tier Ticket Booking & Inventory Engine
- Support for **Free**, **Regular**, **VIP**, **Early Bird**, and **Premium** tickets.
- Real-time inventory reservation preventing overselling or duplicate checkouts.
- Personalized attendee details collection per ticket.
- Instant direct confirmation for free community passes.

### 3. Razorpay Payment Gateway Integration
- Native server-side order generation (`createOrder`).
- Responsive Razorpay Checkout modal with pre-filled attendee contact details.
- Secure server HMAC SHA-256 digital signature verification (`crypto.createHmac`).
- Graceful test fallback mode for local development.

### 4. Cryptographic Digital QR Ticketing
- Generation of 256-bit cryptographically secure verification tokens and token hashes.
- Tamper-proof, high-resolution QR codes encoded into each ticket.
- Digital boarding-pass style ticket view with scannable QR, ticket reference (`EH-XXXX-XXXX`), and status indicator (`ACTIVE`, `USED`, `CANCELLED`).
- Instant **Print Ticket** and **PDF Download** support.
- Automated email delivery via Nodemailer with HTML ticket template.

### 5. In-Browser Turnstile QR Scanner (`/organizer/scanner`)
- Real-time camera QR scanner with automatic environment camera selection.
- Zero-latency ticket authenticity verification.
- **Duplicate Check-in Prevention**: Instant alert if a ticket has already been used with scan timestamp.
- Audio beep and visual green/red turnstile confirmation feedback.
- Manual ticket code / token fallback search input.

### 6. Role-Based Dashboards (RBAC)
- **Attendee Portal (`/dashboard`)**: Active QR passes, booking history, payment references, and event schedules.
- **Organizer Studio (`/organizer`)**:
  - Live revenue metrics (INR), tickets sold, active events, attendee registration counts.
  - Multi-tier Event Creation Wizard (`/organizer/events/new`).
  - Turnstile camera scanner.
  - Attendee rosters and managed events.
- **Admin Panel (`/admin`)**:
  - Platform-wide GMV monitoring and transaction logging.
  - Event catalog moderation (Approve, Draft, Reject).
  - User and organizer rosters.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React, Class Variance Authority, Radix UI |
| **Backend & APIs** | Next.js API Routes (Route Handlers), REST architecture, Zod validation |
| **Database** | PostgreSQL & Prisma ORM (with resilient in-memory zero-config store for local exploration) |
| **Payments** | Razorpay Payment Gateway (Order creation, HMAC signature verification, refund support) |
| **Digital Tickets** | `qrcode`, `html5-qrcode` in-browser scanner, cryptographically random 256-bit tokens |
| **Caching & Rate Limiting** | Redis (`ioredis`) with memory fallback |
| **Email** | Nodemailer with responsive HTML transactional email templates |
| **DevOps & Testing** | Docker, Docker Compose, Vitest, GitHub Actions CI |

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- Node.js 18+ or 22+
- npm or pnpm
- (Optional) Docker & Docker Compose for PostgreSQL & Redis

### 2. Clone / Open Directory
```bash
cd D:\eventhub
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Ensure the key variables are configured:
```ini
# PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/eventhub?schema=public"

# Auth Secret
NEXTAUTH_SECRET="eventhub-super-secret-jwt-key-32chars-min-2026"
NEXTAUTH_URL="http://localhost:3000"

# Razorpay Test Credentials
RAZORPAY_KEY_ID="rzp_test_1DP5mmOlF5G5ag"
RAZORPAY_KEY_SECRET="sQeYk7x6V8Y5n3H9c2L1M0pQ"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_1DP5mmOlF5G5ag"

# Public App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 5. Generate Prisma Client
```bash
npx prisma generate
```

### 6. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 One-Click Demo Credentials

For quick evaluation, click the demo account buttons on the `/login` page:

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Attendee** | `attendee@eventhub.com` | `Password123` | Discover, book tickets, view QR passes, booking history |
| **Organizer** | `organizer@eventhub.com` | `Password123` | Create events, revenue analytics, QR turnstile scanner |
| **Admin** | `admin@eventhub.com` | `Password123` | Platform GMV, event catalog moderation, user management |

---

## 🐳 Docker Deployment

To launch the complete stack (EventHub + PostgreSQL + Redis) using Docker Compose:

```bash
docker-compose up --build -d
```

Services will run on:
- Web Application: `http://localhost:3000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

---

## 🔬 Running Tests

Run the Vitest test suite covering Authentication, Razorpay Signature Verification, QR generation, and Turnstile Check-in:

```bash
npm run test
```

---

## 📁 Project Architecture

```
src/
├── app/
│   ├── (public)/                 # Landing, Explore Events, Categories, How It Works
│   ├── (auth)/                   # Login, Register, Forgot Password
│   ├── (attendee)/dashboard/     # My tickets, bookings, PDF/print passes
│   ├── (organizer)/organizer/    # Creator studio, New Event wizard, QR turnstile scanner
│   ├── (admin)/admin/            # Platform moderation, user management
│   ├── api/                      # REST API endpoints (Auth, Events, Bookings, Razorpay, Validation)
│   ├── layout.tsx                # Root layout, Navbar & Footer
│   └── globals.css               # Tailwind styling & Glassmorphism
├── components/
│   ├── ui/                       # Button, Card, Badge, Input
│   ├── layout/                   # Navbar, Footer
│   ├── events/                   # EventCard, EventFilters, TicketSelector
│   └── tickets/                  # DigitalTicketCard, QrScannerComponent
├── lib/
│   ├── auth/                     # Passwords (bcrypt), JWT, Session helpers
│   ├── db/                       # Prisma client, Seed data, Store service
│   ├── payments/                 # Razorpay order & HMAC signature verification
│   ├── qr/                       # Cryptographic token generator & Turnstile verifier
│   ├── email/                    # Nodemailer sender & HTML email templates
│   ├── redis/                    # Redis client & Sliding window rate limiter
│   └── validation/               # Zod validation schemas
└── types/                        # TypeScript type definitions
```
