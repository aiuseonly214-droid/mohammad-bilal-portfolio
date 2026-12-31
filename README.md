<div align="center">

# Mohammad Bilal — Personal Brand & Portfolio Platform

**Data Analyst · Business Intelligence · Microsoft Excel · SQL · Power BI**

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-mohammad--bilal--portfolio--red.vercel.app-142B4A?style=for-the-badge&logo=vercel&logoColor=white)](https://mohammad-bilal-portfolio-red.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

*A full-stack, CMS-powered personal portfolio engineered for fast recruiter scanning, ATS resume delivery, AI-assisted FAQ discovery, and search engine visibility.*

</div>

---

## Brand & Design Philosophy

| Dimension | Implementation |
|---|---|
| **Brand Identity** | **Mohammad Bilal** — Aspiring Data Analyst (Final-Year BCA Student) |
| **Visual Palette** | Executive Navy (`#142B4A`), Deep Slate (`#203F66`), Accent Blue (`#3478C9`), Crisp White (`#FFFFFF`) |
| **Recruiter UX** | Streamlined high-signal layout designed for 6-second scanning, instant PDF resume download, and interactive project case studies |
| **AI & Search Ready** | Built-in AI Recruiter FAQ Chatbot, dynamic `/llms.txt`, Schema.org `Person` / `ProfilePage` JSON-LD, and XML sitemap |

---

## System Architecture

```mermaid
flowchart LR
    Visitor["Recruiter / Visitor"] --> Public["Public Portfolio (/) & Case Studies (/projects/[slug])"]
    Visitor --> Bot["AI Recruiter FAQ Widget (/api/chat-faq)"]
    Visitor --> Contact["Contact Form (/api/contact)"]
    Crawlers["Google & LLM Crawlers"] --> SEO["/sitemap.xml · /robots.txt · /llms.txt · JSON-LD"]

    Owner["Portfolio Owner"] --> Admin["Private Admin CMS (/admin)"]
    Admin --> Auth["Auth API (/api/admin/auth)"]
    Admin --> CRUD["CRUD API (/api/admin/crud)"]
    Admin --> Upload["Upload API (/api/upload)"]

    Public --> DB["Supabase PostgreSQL (18 Tables)"]
    Bot --> Gemini["Google Gemini AI + Grounded Fallback"]
    Bot --> DB
    Contact --> DB
    CRUD --> DB
    Upload --> Storage["Supabase Storage (portfolio-assets)"]
```

---

## Public Portfolio Structure

All public sections are dynamically powered by Supabase PostgreSQL and fetched in parallel (`Promise.all`) on every request:

| Order | Section | Purpose for Recruiters | Data Source |
|---|---|---|---|
| **1** | **Hero & Quick Stats** | Rotating role headlines, live project/cert/degree counts, target roles, 1-click resume modal | `profiles`, `social_links`, `resumes` |
| **2** | **About** | Analytical background, professional philosophy, core strengths, career focus | `profiles` |
| **3** | **Projects Portfolio** | Filterable & searchable case studies, impact highlights, GitHub/live demo links, dedicated `/projects/[slug]` pages | `projects` |
| **4** | **Experience** | Chronological timeline of roles/internships, responsibilities, business contributions | `experiences` |
| **5** | **Technical Skills** | Categorized competencies (Microsoft Excel, SQL, Power BI) with proficiency tiers | `technical_skills` |
| **6** | **Certifications** | Verified credentials with issuing orgs, credential IDs, and verification links | `certifications` |
| **7** | **Achievements** | Academic distinctions, hackathon awards, and supporting evidence | `achievements` |
| **8** | **Academic Profile** | Education timeline and card views with institutions, grades/CGPA, and coursework | `education` |
| **9** | **Activities Hub** | Tabbed showcase for Public Speaking, Workshops/Events, Research Publications, and Gallery | `communication_journey`, `events`, `research_publications`, `gallery_media` |
| **10** | **ATS Resumes** | Role-specific downloadable PDF resumes (e.g., Data Analyst, BI/MIS) | `resumes` |
| **11** | **Contact** | Validated inquiry form + direct Email, LinkedIn, GitHub, and WhatsApp channels | `contact_messages`, `social_links` |

---

## Tech Stack

| Layer | Technology | Role |
|---|---|---|
| **Framework** | Next.js 15.5 (App Router, Turbopack) | Server-side rendering, API routes, metadata & sitemap generation |
| **Language** | TypeScript 5 | End-to-end type safety across database models, APIs, and UI |
| **Styling** | Tailwind CSS v4 + Lucide Icons | Responsive utility-first styling and clean vector iconography |
| **Database & Storage** | Supabase (PostgreSQL + Storage) | Relational CMS tables (`portfolio-assets` bucket for images & PDFs) |
| **AI Assistant** | `@google/genai` (Gemini API) | Grounded recruiter FAQ chatbot with deterministic keyword fallback |
| **Hosting** | Vercel | Edge deployment, automatic CI/CD from `main`, environment management |

---

## Security & Performance Engineering

| Area | Control Implemented |
|---|---|
| **Session Security** | `httpOnly`, `sameSite: lax`, `secure` (in production) HMAC-SHA256 signed admin cookie via `ADMIN_SESSION_SECRET` (fails closed when unset) |
| **Protected Endpoints** | `/api/admin/crud` and `/api/upload` enforce server-side `checkAdminAuth()` via shared [`src/lib/auth.ts`](./src/lib/auth.ts) |
| **Attack Surface Minimization** | Admin CMS (`/admin`) is intentionally omitted from public navigation and footer links |
| **Spam & Abuse Protection** | `/api/contact` enforces honeypot trapping, strict field validation, and best-effort IP rate limiting (in-memory; use Redis/Upstash for multi-instance production) |
| **Upload Hardening** | `/api/upload` validates MIME whitelist (`JPG, PNG, WEBP, GIF, PDF, MP4`, excluding SVG to prevent stored XSS) and enforces a 10 MB file cap |
| **Query Performance** | Parallelized database reads (`Promise.all`) across homepage, layout metadata, chatbot, and `/llms.txt` |

---

## SEO & LLM Discoverability

| Endpoint / Feature | Purpose |
|---|---|
| [`/sitemap.xml`](./src/app/sitemap.ts) | Dynamic XML sitemap covering homepage, `/llms.txt`, and all published `/projects/[slug]` pages |
| [`/robots.txt`](./src/app/robots.ts) | Allows indexing of public pages while blocking `/admin` and `/api/*` |
| [`/llms.txt`](./src/app/llms.txt/route.ts) | Structured plain-text portfolio knowledge feed for AI assistants and LLM crawlers |
| **Schema.org JSON-LD** | `ProfilePage`, `Person`, `WebSite`, `EducationalOccupationalCredential`, and `alumniOf` graph in [`src/app/page.tsx`](./src/app/page.tsx) |

---

## Local Development

### 1. Prerequisites
- **Node.js** `18+` (or `20+`)
- **npm**

### 2. Install & Configure
```bash
git clone https://github.com/aiuseonly214-droid/mohammad-bilal-portfolio.git
cd mohammad-bilal-portfolio
npm install
cp .env.example .env.local
```

Update `.env.local` with your credentials:

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for DB) | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for DB) | Supabase public/publishable anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes (server) | Supabase service role key (server-side only) |
| `ADMIN_EMAIL` | Yes | Admin login email for `/admin` |
| `ADMIN_PASSWORD` | Yes | Admin login password for `/admin` |
| `ADMIN_SESSION_SECRET` | Yes (prod) | Random 32+ character secret for session cookies |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical live URL (`https://mohammad-bilal-portfolio-red.vercel.app`) |
| `GEMINI_API_KEY` | Optional | Google Gemini API key (uses grounded fallback if omitted) |

### 3. Supabase Database Setup
1. Open your Supabase project → **SQL Editor**.
2. Run [`supabase/supabase_complete_setup.sql`](./supabase/supabase_complete_setup.sql) to create all 18 tables, RLS policies, and starter data.
3. In **Storage**, ensure a public bucket named `portfolio-assets` exists.

### 4. Run Locally
```bash
npm run dev
```
- **Public Portfolio:** `http://localhost:3000`
- **Admin CMS:** `http://localhost:3000/admin`

---

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Start production server |
