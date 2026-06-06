# 🐴 Ponies & Pilates India

**Premium full-stack wellness platform** — Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · MongoDB · JWT Auth

> Mahalaxmi Racecourse, Mumbai

---

## Tech Stack

| Layer    | Technology                                   |
| -------- | -------------------------------------------- |
| Frontend | Next.js 15 (App Router), React, TypeScript   |
| Styling  | Tailwind CSS, Framer Motion                  |
| Backend  | Next.js API Routes (Node.js runtime)         |
| Database | MongoDB via Mongoose                         |
| Auth     | JWT (HTTP-only cookies) + bcrypt (12 rounds) |
| Icons    | Lucide React                                 |

---

## Quick Start

### 1. Install dependencies

\`\`\`bash
cd ponies-pilates
npm install
\`\`\`

### 2. Configure .env.local

\`\`\`env
MONGODB_URI=mongodb://localhost:27017/ponies-pilates
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRES_IN=7d
\_APP_URL=http://localhost:3000
\`\`\`

### 3. Start MongoDB

\`\`\`bash
brew services start mongodb-community # macOS
sudo systemctl start mongod # Linux
\`\`\`
Or use MongoDB Atlas free tier — paste the connection string into MONGODB_URI.

### 4. Run dev server

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000

---

## Project Structure

\`\`\`
ponies-pilates/
├── app/
│ ├── api/
│ │ ├── auth/login/route.ts POST /api/auth/login
│ │ ├── auth/signup/route.ts POST /api/auth/signup
│ │ ├── auth/logout/route.ts POST /api/auth/logout
│ │ ├── auth/me/route.ts GET /api/auth/me
│ │ ├── events/route.ts GET /api/events
│ │ └── classes/route.ts GET /api/classes
│ ├── layout.tsx
│ └── page.tsx
├── components/
│ ├── layout/Navbar.tsx
│ ├── layout/Footer.tsx
│ ├── sections/Hero.tsx
│ ├── sections/About.tsx
│ ├── sections/Events.tsx
│ ├── sections/Classes.tsx
│ ├── sections/WhyUs.tsx
│ ├── sections/Testimonials.tsx
│ ├── sections/Gallery.tsx
│ ├── sections/CTA.tsx
│ ├── ui/AuthModal.tsx
│ └── ui/Button.tsx
├── lib/
│ ├── auth-context.tsx
│ ├── mongodb.ts
│ ├── jwt.ts
│ └── utils.ts
├── server/models/
│ ├── User.ts (bcrypt pre-save hook, comparePassword)
│ ├── Event.ts
│ └── Booking.ts (Razorpay + Stripe fields ready)
└── types/index.ts
\`\`\`

---

## Auth Flow

- **Signup**: validates 10-digit Indian mobile, hashes password (bcrypt 12 rounds), returns JWT in HTTP-only cookie
- **Login**: fetches user with passwordHash (select:false), compares with bcrypt, sets cookie
- **Me**: reads cookie or Bearer token, verifies JWT, returns user
- **Logout**: clears cookie (maxAge: 0)

---

## Future-Ready Architecture

The Booking model already has fields for:

- \`razorpayOrderId\` — Razorpay integration
- \`stripePaymentIntentId\` — Stripe integration
- \`paymentStatus\`, \`status\` — booking lifecycle

Next steps to add:

- [ ] /dashboard user page
- [ ] Razorpay payment flow
- [ ] Admin panel (CRUD events)
- [ ] Email confirmations (Resend)
- [ ] Membership plans
- [ ] WhatsApp notifications (Twilio/Gupshup)

---

## Deploy to Vercel

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

Set MONGODB_URI and JWT_SECRET in Vercel dashboard Environment Variables.

---

## Design Tokens

\`\`\`
rose-dark: #6B2D3E (primary)
pink: #C4637A (accent)
blush: #F2D9E3 (soft bg)
cream: #FDF5F7 (page bg)
dark: #3D1A24 (dark sections)

Serif: Cormorant Garamond
Sans: DM Sans
\`\`\`

© 2025 Ponies & Pilates India
