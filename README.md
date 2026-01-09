# Gaza Aid News API (Final Project)

Backend-only Node.js API that:
- Scrapes “المساعدات” news from **المتقدمون** (first 10 pages).
- Stores news in a database **without duplicates**.
- Provides APIs to list news with **pagination** and add **likes**.
- Provides **Swagger** API documentation at `/api-docs`.

---

## Tech Stack
- Node.js + Express
- Prisma v7
- SQLite (via libSQL adapter)
- Swagger (OpenAPI 3) using `swagger-ui-express` + `swagger-jsdoc`
- Cheerio + Axios for scraping
- nodemon for development

---

## Features
- ✅ Scrape first 10 pages from the “المساعدات” label
- ✅ Save/update news without duplicates (unique by URL)
- ✅ List news with pagination (ordered by newest)
- ✅ Like endpoint (increment likes)
- ✅ Standard API response format
- ✅ Swagger UI documentation

---

## Project Structure

src/

        app.js
        server.js

    routes/

        news.routes.js
        admin.routes.js

    controllers/

        news.controller.js
        admin.controller.js

    services/

        scraper.service.js
        sync.service.js

    middleware/

        error.middleware.js
        notfound.middleware.js

    utils/

        response.js

    docs/

        swagger.js

prisma/

    schema.prisma

prisma.config.ts

.env

---

## Requirements
- Node.js (works on Node 24, recommended Node 20/22 LTS)
- npm

---

## Installation

```bash
npm install

Environment Variables

Create .env in project root:
PORT=3000
DATABASE_URL="file:./dev.db"
ADMIN_API_KEY="change_me"
CRON_ENABLED=false
NODE_ENV=development

ADMIN_API_KEY is used to protect admin endpoints like /api/admin/scrape.

Prisma (v7) Notes

This project uses Prisma v7:

schema.prisma datasource does not contain url = env("DATABASE_URL").

Database URL is configured in prisma.config.ts.

PrismaClient uses libSQL adapter.

Generate client and run migrations:

npx prisma generate
npx prisma migrate dev --name init

Running the Project
Development

npm run dev

Server:

Health check: http://localhost:3000/health

Swagger docs: http://localhost:3000/api-docs

