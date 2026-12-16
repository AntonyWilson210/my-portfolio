# Antony Wilson S — Student Portfolio

A production-shaped student portfolio for **Antony Wilson S**, a Java Full Stack Developer and B.E. Cyber Security graduate (2026). The frontend is a React single-page app with local JSON fallback content; the backend is a layered Spring Boot REST API that can run on H2 locally or MySQL in production.

The site is intentionally honest about what has and has not been supplied. The portrait and resume are the owner's real assets; project covers and certificate scans remain clearly marked placeholders until genuine files replace them.

---

## Stack

| Layer    | Technology                                                             |
| -------- | ---------------------------------------------------------------------- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router 7                       |
| Icons    | `lucide-react` for UI icons, `react-icons` for brand/technology logos  |
| Fonts    | Self-hosted Plus Jakarta Sans + JetBrains Mono (Fontsource)            |
| Backend  | Java 17, Spring Boot 3.5, Spring Web, Spring Data JPA, Bean Validation |
| Database | H2 in-memory for local development, MySQL 8 for production             |
| API docs | springdoc-openapi / Swagger UI                                         |
| Build    | npm + Vite, Maven Wrapper (`./mvnw`)                                   |

---

## Repository layout

```text
.
├── index.html                  # SEO metadata, no-flash theme script, JSON-LD
├── public/
│   ├── media/placeholders/     # Clearly marked SVG placeholders for covers/scans
│   ├── resume/                 # Unused template placeholder (real CV is hosted on ImageKit)
│   └── favicon.svg
├── src/
│   ├── components/             # Shared UI, cards, navbar, footer, lightbox
│   ├── context/                # API loading + local fallback provider
│   ├── data/fallback/          # Offline content (profile, skills, projects, ...)
│   ├── hooks/                  # Theme, reveal, typewriter, modal, SEO
│   ├── lib/                    # API client, tech icon map, utilities
│   ├── pages/                  # Home, certificates, project case study, 404
│   ├── sections/               # Hero, about, skills, projects, journey, contact
│   ├── App.jsx                 # Router, lazy routes, layout shell
│   ├── index.css               # Tailwind theme and design tokens
│   └── main.jsx
├── backend/
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   └── src/
│       ├── main/java/...       # controller → service → repository → model
│       ├── main/resources/     # application.yml + local / prod profiles
│       └── test/java/...       # MockMvc integration tests
├── .env.example
└── backend/.env.example
```

---

## Quick start

### Prerequisites

- Node.js 20+ and npm
- Java 17+
- MySQL 8 only if you want to run the production profile locally
- No system Maven is required — the Maven Wrapper is committed

### 1. Frontend

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. Vite proxies `/api` to `http://localhost:8080`, so the dev server works with or without the backend running. When the API is unavailable the UI renders the bundled fallback content immediately.

### 2. Backend (H2, no MySQL required)

```bash
cd backend
./mvnw spring-boot:run
```

The API starts on <http://localhost:8080> using the `local` profile:

- API health: <http://localhost:8080/api/health>
- Swagger UI: <http://localhost:8080/swagger-ui.html>
- OpenAPI JSON: <http://localhost:8080/v3/api-docs>
- H2 console: <http://localhost:8080/h2-console> (`jdbc:h2:mem:portfolio`, user `sa`, empty password)

Seed data is inserted on first start. The H2 database is in-memory, so contact messages are cleared when the backend stops.

### 3. Frontend against a deployed API

Create a local `.env` from `.env.example` and set:

```bash
VITE_API_BASE_URL=https://your-backend.example.com
```

Leave it empty during local development to use the Vite proxy. Rebuild after changing the value.

---

## Environment variables

### Frontend

| Variable            | Default                 | Purpose                                                                                        |
| ------------------- | ----------------------- | ---------------------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | empty                   | Absolute API origin for production builds. Empty means same-origin `/api` (Vite proxy in dev). |
| `VITE_PROXY_TARGET` | `http://localhost:8080` | Dev-only proxy target used by `vite.config.js`.                                                |

### Backend

| Variable                 | Default                                     | Purpose                                                                                             |
| ------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `SPRING_PROFILES_ACTIVE` | `local`                                     | Use `prod` for MySQL deployments.                                                                   |
| `PORT`                   | `8080`                                      | HTTP port.                                                                                          |
| `DB_URL`                 | `jdbc:mysql://localhost:3306/portfolio?...` | MySQL JDBC URL.                                                                                     |
| `DB_USERNAME`            | `portfolio`                                 | MySQL user.                                                                                         |
| `DB_PASSWORD`            | empty                                       | MySQL password.                                                                                     |
| `DB_POOL_SIZE`           | `10`                                        | Hikari maximum pool size.                                                                           |
| `JPA_DDL_AUTO`           | `update`                                    | Schema strategy for the `prod` profile.                                                             |
| `FRONTEND_ORIGINS`       | local origins                               | Comma-separated allowed CORS origins, e.g. `https://antonywilson.dev,https://www.antonywilson.dev`. |
| `SEED_DATA_ENABLED`      | `true`                                      | Insert portfolio content on first start. Set to `false` once the database is managed separately.    |

---

## API

Base path: `/api`. All responses are JSON.

| Method | Path                               | Description                                                             |
| ------ | ---------------------------------- | ----------------------------------------------------------------------- |
| `GET`  | `/api/health`                      | Service status, name and timestamp.                                     |
| `GET`  | `/api/profile`                     | Profile, education, publications and social links.                      |
| `GET`  | `/api/skills`                      | Skill groups with `usedIn` project context.                             |
| `GET`  | `/api/projects`                    | Project summaries and case-study content.                               |
| `GET`  | `/api/projects/{slug}`             | One project case study; `404` JSON when missing.                        |
| `GET`  | `/api/certificates?provider=NPTEL` | Certificates, optionally filtered by provider.                          |
| `GET`  | `/api/timeline`                    | `{ "experience": [...], "education": [...] }`.                          |
| `POST` | `/api/contact`                     | Validated contact submission. Returns `201` with the stored message id. |

### Contact validation

`POST /api/contact` accepts:

```json
{
  "name": "Priya Raman",
  "email": "priya@example.com",
  "subject": "Java full-stack role",
  "message": "Hello Antony, I would like to discuss a full-stack opening.",
  "website": ""
}
```

- `name`: 2–80 characters
- `email`: valid address, at most 160 characters
- `subject`: optional, at most 120 characters
- `message`: 10–2000 characters
- `website`: hidden honeypot; non-empty submissions are silently discarded

Validation failures return `400` with an `ApiError` body and a `fieldErrors` map. The frontend highlights those fields, keeps the draft, and offers a prefilled `mailto:` fallback when the API is unreachable.

The contact endpoint stores messages in the database. It does **not** send email. For a real launch, monitor the `contact_messages` table or connect the service to an email provider.

---

## Using MySQL

Create a database and user:

```sql
CREATE DATABASE portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'portfolio'@'%' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON portfolio.* TO 'portfolio'@'%';
FLUSH PRIVILEGES;
```

Run the backend with the `prod` profile:

```bash
cd backend
SPRING_PROFILES_ACTIVE=prod \
DB_URL='jdbc:mysql://localhost:3306/portfolio?useSSL=false&serverTimezone=UTC&characterEncoding=UTF-8' \
DB_USERNAME=portfolio \
DB_PASSWORD=change-me \
./mvnw spring-boot:run
```

`JPA_DDL_AUTO` defaults to `update` for convenience. In a mature deployment, switch to `validate` and manage schema changes with Flyway or Liquibase.

---

## Editing content

There are two copies of the portfolio content:

1. `src/data/fallback/*.json` — used instantly by the UI and whenever the API is offline.
2. `backend/src/main/java/com/antonywilson/portfolio/config/DataSeeder.java` — seeds the database on first start.

Keep both in sync when changing profile details, skills, projects, certificates or timeline entries. The API DTOs mirror the JSON shapes in `src/data/fallback/`.

### Owner asset checklist

Replace every clearly marked placeholder before sharing the portfolio publicly.

| Asset                | Current placeholder                                               | Replace with                                                                                                                       |
| -------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Portrait             | Supplied — ImageKit JPEG (800×1000, ~106 KB via `?tr=w-800,q-80`) | Already wired through `photoUrl` / `photoAlt` in the profile JSON and seeder. Replace only if the photograph changes.              |
| Resume               | Supplied — ImageKit PDF (`Antony Wilson S - Resume.pdf`)          | Already wired through `resumeUrl`. Replace only if the CV changes.                                                                 |
| Project covers       | `public/media/placeholders/project-*.svg`                         | Real screenshots or diagrams (WebP, ~1200×675), then update `coverImage` / `coverAlt`.                                             |
| Certificate previews | `public/media/placeholders/certificate-*.svg`                     | Scanned or exported certificate images; update `imageUrl` / `imageAlt` and set `placeholder: false` only when the scan is genuine. |
| Certificate files    | `fileUrl: null`                                                   | Public PDF/image URLs if downloads should be offered. Download buttons stay hidden while `fileUrl` is null.                        |
| Credential URLs      | `credentialUrl: null`                                             | Verification links only when they exist.                                                                                           |
| Project links        | `liveUrl: null`, `githubUrl: null`                                | Real demo/repository URLs. Until then the UI labels the GitHub action as a profile fallback, never as a project repository.        |
| Publication titles   | `"Paper"`, `"Webinar"` entries                                    | Exact published titles and venues where available.                                                                                 |
| Contact details      | `+91 9345283609`, `antonywilson210@gmail.com`                     | Confirm or replace before launch.                                                                                                  |

Do not add metrics, employers, dates, live links or credentials that cannot be verified.

---

## Accessibility and performance

- Semantic landmarks, one `<h1>` per page, skip link, visible focus rings, labelled controls and alt text on images.
- Certificate lightbox is keyboard operable: focus moves inside, Tab is trapped, `Escape` closes, and focus returns to the triggering card.
- Journey tabs support `ArrowLeft`, `ArrowRight`, `Home` and `End`.
- The closed mobile menu uses `inert` so background links cannot be tabbed into.
- `prefers-reduced-motion` disables the typewriter, reveal transitions and smooth scrolling.
- Images use explicit dimensions and lazy loading below the fold; fonts are self-hosted and route pages are code-split.
- Dark mode is stored in `localStorage` and applied before first paint to avoid a flash.

Recommended next step for real photographs and screenshots: export WebP/AVIF at the intended display size and replace the SVG placeholders.

---

## Verification

```bash
# Frontend
npm run lint
npm run build

# Backend
cd backend
./mvnw test
```

The backend test suite covers health, profile, skills, projects, certificate filtering, timeline grouping, contact validation, the honeypot, CORS preflight and the OpenAPI document.

---

## Deployment

### Frontend — Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_BASE_URL` to the public backend origin.
- Add an SPA rewrite so React Router deep links work:

**Vercel (`vercel.json`)**

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify (`netlify.toml`)**

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Backend — Render / Railway / Fly.io

- Root directory: `backend`
- Build: `./mvnw clean package -DskipTests`
- Start: `java -jar target/portfolio-api-1.0.0.jar`
- Runtime: Java 17+
- Health check path: `/api/health`
- Set `SPRING_PROFILES_ACTIVE=prod`, MySQL credentials, and `FRONTEND_ORIGINS` to the exact frontend origin(s).

If the backend sleeps or is unreachable, the frontend continues to render its fallback content. The contact form will show an error and offer the email draft fallback instead of silently failing.

---

## Notes

- Root is not a Git repository yet; initialise one before publishing.
- All placeholder assets are intentionally marked as placeholders inside the artwork itself.
- Portfolio content belongs to Antony Wilson S. Replace the placeholder assets and review every claim before going live.
