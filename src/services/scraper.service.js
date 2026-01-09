const axios = require("axios");
const cheerio = require("cheerio");

const START_URL =
  "https://www.motqdmon.com/search/label/%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A7%D8%AA";

function absUrl(href) {
  if (!href) return null;
  if (href.startsWith("http")) return href;
  return `https://www.motqdmon.com${href.startsWith("/") ? "" : "/"}${href}`;
}

function pickFirstText($root, selectors) {
  for (const sel of selectors) {
    const t = $root.find(sel).first().text().replace(/\s+/g, " ").trim();
    if (t) return t;
  }
  return null;
}

function parseDateLoose(text) {
  if (!text) return null;
  return null;
}

function extractPostsFromHtml(html) {
  const $ = cheerio.load(html);

  const anchors = $(
    "h3.post-title a, h2.post-title a, a[rel='bookmark'], .post-title a"
  );

  const posts = [];
  anchors.each((_, a) => {
    const $a = $(a);
    const title = $a.text().replace(/\s+/g, " ").trim();
    const url = $a.attr("href");
    if (!title || !url) return;

    const container = $a.closest("div, article, li");
    const publishedText =
      pickFirstText(container, [
        "h2.date-header span",
        ".date-header span",
        ".post-timestamp",
        "abbr.published",
        "span.published",
        "time",
      ]) ||
      pickFirstText($a.parent(), ["+*"]) ||
      null;

    posts.push({
      title,
      url: absUrl(url),
      publishedText: publishedText || null,
      publishedAt: parseDateLoose(publishedText),
    });
  });

  const uniq = new Map();
  for (const p of posts) {
    if (!p.url) continue;
    if (!uniq.has(p.url)) uniq.set(p.url, p);
  }
  return [...uniq.values()];
}

function getOlderLink(html) {
  const $ = cheerio.load(html);
  const href =
    $("a.blog-pager-older-link").attr("href") ||
    $("a:contains('رسائل أقدم')").attr("href");
  return absUrl(href);
}

async function scrapeFirst10Pages() {
  const all = [];
  let url = START_URL;

  for (let page = 1; page <= 10; page++) {
    const { data: html } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; GazaAidNewsBot/1.0; +https://example.com)",
      },
      timeout: 20000,
    });

    const posts = extractPostsFromHtml(html);
    all.push(...posts);

    const nextUrl = getOlderLink(html);
    if (!nextUrl) break;
    url = nextUrl;
  }

  const uniq = new Map();
  for (const p of all) {
    if (!p.url) continue;
    if (!uniq.has(p.url)) uniq.set(p.url, p);
  }
  return [...uniq.values()];
}

module.exports = { scrapeFirst10Pages, START_URL };
