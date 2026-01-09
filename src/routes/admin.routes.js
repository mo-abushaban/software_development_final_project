const router = require("express").Router();
const { runScrape } = require("../controllers/admin.controller");

/**
 * @openapi
 * /api/admin/scrape:
 *   post:
 *     summary: Scrape first 10 pages and upsert into DB
 *     tags: [Admin]
 *     security:
 *       - AdminApiKey: []
 *     responses:
 *       200:
 *         description: Scrape done
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/StandardResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         scraped: { type: integer, example: 120 }
 *                         saved: { type: integer, example: 120 }
 *       401:
 *         description: Unauthorized
 */
router.post("/scrape", runScrape);

module.exports = router;
