# WireFizz Ambassador Portal

Production-oriented Next.js application for WireFizz Campus Ambassadors and the internal team to register, qualify, track, convert, and commission genuine business leads.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, shadcn-style local UI primitives, Lucide, React Hook Form/Zod-compatible validation, Auth.js credentials sessions, PostgreSQL, Prisma, Resend, Cloudinary, Framer Motion package ready for targeted motion.

## Features
Role-based access for Admin, Campus Ambassador and Sales; email verification and password reset; ambassador approval; multi-step lead registration with automatic attribution and duplicate checks; private ambassador data isolation; lead status history, notes, assignment and attachments; clients; project conversion; server-side configurable commission calculation; commission payment records; notifications; audit logs; analytics; global admin search; CSV exports; responsive dark WireFizz UI.

## Setup
1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and fill `DATABASE_URL` and `AUTH_SECRET`. Add `RESEND_API_KEY` and `CLOUDINARY_URL` for live email and authenticated file storage.
3. Run `npm install`.
4. Run `npx prisma migrate dev` for local development, or `npm run db:deploy` in production after migration review.
5. Run `npm run db:seed` for marked demo records.
6. Start with `npm run dev` and open `http://localhost:3000`.

## Demo accounts
All demo accounts use password `Demo1234!`.

- Admin: `admin@wirefizz.demo`
- Sales: `sales1@wirefizz.demo`, `sales2@wirefizz.demo`
- Ambassador: `ambassador1@wirefizz.demo` through `ambassador5@wirefizz.demo`

These are seed-only credentials. Never use them for a real deployment.

## Authentication and authorization
Auth.js uses a Credentials provider with bcrypt password hashes and JWT-backed secure sessions. Authentication pages are `/login`, `/register`, `/forgot-password`, `/reset-password`, and `/verify-email`. Public registration always creates `CAMPUS_AMBASSADOR` users with `PENDING` status; the user must verify email and an Admin must activate the account. Server guards enforce role access on all protected pages and APIs. Ambassador lead pages always include `ambassadorId = current user` in server queries.

## Lead lifecycle
Statuses: `SUBMITTED → UNDER_REVIEW → CONTACTED → QUALIFIED → MEETING_SCHEDULED → PROPOSAL_SENT → NEGOTIATION → WON`, with `LOST` and `REJECTED` exits. Every status update writes `LeadStatusHistory` and an audit entry. Potential duplicates are checked using company name, contact email, phone and normalized website domain.

## Commission architecture
Commission rules are stored in `SystemSetting`, not hard-coded into UI. On project conversion, the server calculates `commissionable amount = max(project value - expenses, 0)` and applies the configured percentage. The database separately stores revenue, expenses, commissionable amount, percentage, commission amount, commission status and payment history.

## File uploads
Lead evidence supports PNG/JPG/JPEG/PDF and enforces the Admin-configured max size. Uploads use Cloudinary authenticated assets; the database stores metadata and private storage keys. `/api/files/[id]` verifies the current user's authorization before issuing a signed access redirect.

## CSV exports
Admin-only endpoints: `/api/admin/export/leads`, `/clients`, `/projects`, `/commissions`, and `/ambassadors`.

## Production deployment
1. Provision PostgreSQL on Neon, Supabase, RDS or another managed provider.
2. Create Cloudinary account and set `CLOUDINARY_URL`.
3. Create Resend API key and verified sender; set `RESEND_API_KEY` and `EMAIL_FROM`.
4. Configure all environment variables in Vercel.
5. Run `npm run db:deploy` and `npm run db:seed` only if demo data is desired.
6. Deploy. Set `NEXT_PUBLIC_APP_URL` and `NEXTAUTH_URL` to the public HTTPS origin.

## Security notes
Secrets stay server-side; passwords are bcrypt-hashed; Prisma parameterizes database access; protected pages/actions/APIs enforce sessions and roles; uploads validate type and size and are private; email/reset tokens are random and stored hashed. For horizontally scaled high-traffic production, replace the included in-memory utility rate limiter with Redis/Upstash at the edge or reverse proxy. Use a CSP and provider-specific security headers at your hosting layer.

## Architecture
`src/app` contains route surfaces, `src/components` reusable UI and flows, `src/lib` auth/database/validation/utilities, `src/server/actions` mutation boundaries, `src/server/services` cross-cutting audit/notification/settings logic, and `prisma` owns normalized PostgreSQL schema and seed data. Business calculations run on the server rather than in client components.

## Quality checks
Run:

```bash
npm run typecheck
npm run lint
npm run build
```

The package intentionally excludes `node_modules`, `.next`, and real secrets.
