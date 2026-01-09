require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const adapterPkg = require("@prisma/adapter-libsql");
const PrismaLibSQL =
  adapterPkg.PrismaLibSQL ??
  adapterPkg.PrismaLibSql ??
  adapterPkg.default?.PrismaLibSQL ??
  adapterPkg.default?.PrismaLibSql;

if (!PrismaLibSQL) {
  throw new Error(
    "Cannot find PrismaLibSQL export from @prisma/adapter-libsql. Check package version/exports."
  );
}

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function upsertNewsMany(items) {
  let count = 0;
  for (const item of items) {
    if (!item?.url || !item?.title) continue;

    await prisma.news.upsert({
      where: { url: item.url },
      create: {
        title: item.title,
        url: item.url,
        publishedText: item.publishedText || null,
        publishedAt: item.publishedAt || null,
      },
      update: {
        title: item.title,
        publishedText: item.publishedText || null,
        publishedAt: item.publishedAt || null,
      },
    });

    count++;
  }
  return { count };
}

module.exports = { prisma, upsertNewsMany };
