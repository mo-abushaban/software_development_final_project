const router = require("express").Router();
const { listNews, getNews, likeNews } = require("../controllers/news.controller");

/**
 * @openapi
 * /api/news:
 *   get:
 *     summary: List news (paginated)
 *     tags: [News]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10, minimum: 1, maximum: 50 }
 *         description: Items per page
 *     responses:
 *       200:
 *         description: News fetched
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/StandardResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items: { $ref: '#/components/schemas/News' }
 *                     meta:
 *                       $ref: '#/components/schemas/PaginationMeta'
 */
router.get("/", listNews);

/**
 * @openapi
 * /api/news/{id}:
 *   get:
 *     summary: Get a single news item
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: News fetched
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/StandardResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/News'
 *       404:
 *         description: News not found
 */
router.get("/:id", getNews);

/**
 * @openapi
 * /api/news/{id}/like:
 *   post:
 *     summary: Like a news item
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       201:
 *         description: Liked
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
 *                         id: { type: integer, example: 1 }
 *                         likes: { type: integer, example: 6 }
 *       404:
 *         description: News not found
 */
router.post("/:id/like", likeNews);

module.exports = router;
