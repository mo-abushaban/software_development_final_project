const { ok, created, fail } = require("../utils/response");
const { prisma } = require("../services/sync.service");

async function listNews(req, res, next) {
  try {
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || "10", 10), 1), 50);
    const skip = (page - 1) * limit;

    const [total, items] = await Promise.all([
      prisma.news.count(),
      prisma.news.findMany({
        orderBy: [
          { publishedAt: "desc" },
          { createdAt: "desc" }
        ],
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          url: true,
          publishedText: true,
          publishedAt: true,
          likes: true,
        },
      }),
    ]);

    const totalPages = Math.max(Math.ceil(total / limit), 1);

    return ok(
      res,
      items,
      { page, limit, total, totalPages },
      "News fetched"
    );
  } catch (e) {
    next(e);
  }
}

async function getNews(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const item = await prisma.news.findUnique({ where: { id } });
    if (!item) return fail(res, 404, "News not found");
    return ok(res, item, null, "News fetched");
  } catch (e) {
    next(e);
  }
}

async function likeNews(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    const updated = await prisma.news.update({
      where: { id },
      data: { likes: { increment: 1 } },
      select: { id: true, likes: true },
    });

    return created(res, updated, "Liked");
  } catch (e) {
    e.status = 404;
    e.message = "News not found";
    next(e);
  }
}

module.exports = { listNews, getNews, likeNews };
