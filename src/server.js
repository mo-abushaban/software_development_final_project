require("dotenv").config();
const app = require("./app");
const cron = require("node-cron");
const { scrapeFirst10Pages } = require("./services/scraper.service");
const { upsertNewsMany } = require("./services/sync.service");
const open = require("open").default;


const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  const url = `http://localhost:${PORT}/api-docs`;
  console.log(`API running on http://localhost:${PORT}`);
  console.log(`Swagger: ${url}`);

  if (process.env.NODE_ENV !== "production") {
    try {
      await open(url);
    } catch (e) {
      console.log("Could not auto-open browser:", e.message);
    }
  }
});


if (process.env.CRON_ENABLED === "true") {
  cron.schedule("0 * * * *", async () => {
    try {
      const items = await scrapeFirst10Pages();
      await upsertNewsMany(items);
      console.log(`[cron] scraped=${items.length}`);
    } catch (e) {
      console.error("[cron] failed", e.message);
    }
  });
}
