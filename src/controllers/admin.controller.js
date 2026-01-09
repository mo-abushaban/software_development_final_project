const { ok, fail } = require("../utils/response");
const { scrapeFirst10Pages } = require("../services/scraper.service");
const { upsertNewsMany } = require("../services/sync.service");

async function runScrape(req, res, next) {
  try {
    const key = req.header("x-api-key");
    if (!key || key !== process.env.ADMIN_API_KEY) {
      return fail(res, 401, "Unauthorized");
    }

    const items = await scrapeFirst10Pages();
    const result = await upsertNewsMany(items);

    return ok(res, { scraped: items.length, saved: result.count }, null, "Scrape done");
  } catch (e) {
    next(e);
  }
}

module.exports = { runScrape };
