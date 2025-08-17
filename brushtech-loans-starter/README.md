# BRUSHTECH LOANS – Starter

Minimal Next.js 14 + Tailwind + Prisma (SQLite) + Nodemailer project for a Kenya-based loan site.

## Quickstart

```bash
# 1) Install deps
npm install

# 2) Configure environment
cp .env.example .env  # edit values

# 3) Initialize DB
npx prisma migrate dev --name init

# 4) Run
npm run dev
```

Open http://localhost:3000

### Admin
- Go to `/admin`
- Enter `ADMIN_PASSWORD` to load applications.

### API
- `POST /api/applications` (public submit)
- `GET /api/applications` (requires `Authorization: Bearer ADMIN_PASSWORD`)

### Notes
- Interest: 30% per month (simple interest).
- Repayments via M-Pesa to the configured contact number. Use National ID as reference.
- Email notifications sent to `ADMIN_EMAIL` via your SMTP.
