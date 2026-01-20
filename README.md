# Recruiting Platform

RecruitCo is a recruiting company website + ATS-lite platform built with
Next.js 14, Prisma, PostgreSQL, NextAuth, Tailwind, and shadcn/ui.

## Local setup
1) Install dependencies
```bash
npm install
```

2) Configure environment
```bash
cp .env.example .env
```

3) Run Postgres (example with Docker)
```bash
docker run --name recruiting-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
```

4) Migrate + generate Prisma client
```bash
npm run prisma:migrate
npm run prisma:generate
```

5) Seed demo data
```bash
npm run seed
```

6) Run the app
```bash
npm run dev
```

## Demo accounts
- admin@demo.com / Admin12345!
- recruiter@demo.com / Recruiter12345!
- employer@demo.com / Employer12345!
- candidate@demo.com / Candidate12345!

## Key routes
- Marketing: /, /about, /industries, /employers, /candidates, /success-stories, /blog, /contact
- Job board: /jobs, /jobs/[slug]
- Auth: /auth/login, /auth/register
- Candidate: /candidate, /candidate/profile, /candidate/applications
- Recruiter: /recruiter, /recruiter/jobs/[id]
- Employer: /employer
- Admin: /admin

## Notes
- Resume uploads store locally in /uploads by default.
- Job alert cron stub: POST /api/cron/job-alerts with x-cron-secret header.
