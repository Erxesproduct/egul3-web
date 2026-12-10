import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 2082;
const DOMAIN = "egul3.com";
const YOUTUBE_CHANNEL_ID = "UCfZBaZz6nXLdHxdg_aWkLLA";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${base || "product"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const flat = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    const children = flattenCategories(node.children || []);
    flat.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      image: node.image || null,
      isFeatured: Boolean(node.is_featured),
      children,
    });
  }
  return flat;
}

function buildRootMap(roots) {
  const parentLookup = new Map();
  const nameLookup = new Map();
  function walk(node, rootId) {
    parentLookup.set(node.id, rootId);
    nameLookup.set(node.id, node.name);
    for (const ch of node.children || []) walk(ch, rootId);
  }
  for (const r of roots) walk(r, r.id);
  return { parentLookup, nameLookup };
}

function classifyVibe(name, rootId) {
  const lower = String(name || "").toLowerCase();
  if (
    rootId === 16464 ||
    lower.includes("сургалт") ||
    lower.includes("lettering") ||
    lower.includes("brush") ||
    lower.includes("бийр") ||
    lower.includes("сурах бичиг")
  ) {
    return "lettering";
  }
  if (rootId === 16463 || lower.includes("дэвтэр")) return "notebooks";
  if (rootId === 16462 || lower.includes("стикер") || lower.includes("sticker")) return "stickers";
  if (rootId === 211082 || lower.includes("шинэ жил") || lower.includes("монита")) return "seasonal";
  if (rootId === 113837 || lower.includes("захиалг") || lower.includes("нэртэй") || lower.includes("жааз")) {
    return "custom";
  }
  return "gifts";
}

async function fetchYoutubeVideos() {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      { signal: AbortSignal.timeout(15000) }
    );
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
      const e = m[1];
      const videoId = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] || "";
      const title = e.match(/<title>([^<]+)<\/title>/)?.[1] || "";
      const publishedAt = e.match(/<published>([^<]+)<\/published>/)?.[1] || "";
      const views = Number(e.match(/views="(\d+)"/)?.[1] || 0);
      const description = (e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .trim();

      let linkedProductId = 166797;
      let tagMn = "Леттеринг сургалт";
      if (title.toLowerCase().includes("ipad")) {
        linkedProductId = 143872;
        tagMn = "iPad Леттеринг";
      } else if (title.toLowerCase().includes("practice") || title.includes("жаргал")) {
        linkedProductId = 546766;
        tagMn = "Бийрэн дасгал";
      }

      return {
        videoId,
        title,
        publishedAt,
        views,
        description: description.slice(0, 260),
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
        linkedProductId,
        tagMn,
      };
    });
    return entries.filter((v) => v.videoId);
  } catch {
    return [];
  }
}

async function run() {
  console.log(`[import] Fetching EGUL3 Creative Studio (${DOMAIN})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load egul3.com shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const { parentLookup, nameLookup } = buildRootMap(categories);

  // Fetch all pages of products
  let page = 1;
  const rawProducts = [];
  while (page <= 15) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Found ${rawProducts.length} products. Enriching details in batches...`);

  const products = [];
  const BATCH_SIZE = 10;
  for (let i = 0; i < rawProducts.length; i += BATCH_SIZE) {
    const chunk = rawProducts.slice(i, i + BATCH_SIZE);
    const details = await Promise.all(
      chunk.map(async (item) => {
        try {
          const detailRes = await fetch(
            `https://api.zochil.io/v3/storefront/products/by-shop-and-id/${SHOP_ID}/${item.id}`,
            { signal: AbortSignal.timeout(15000) }
          ).then((x) => x.json());
          return detailRes?.data || item;
        } catch {
          return item;
        }
      })
    );

    for (const p of details) {
      const price = Math.round(Number(p.price || 0));
      const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
      const salePrice =
        rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
          ? Math.round(Number(rawSale))
          : null;
      const discountPercent =
        salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

      const images = parseImages(p.images);
      const description = cleanHtmlToText(p.description || "");
      const shortDescription =
        cleanHtmlToText(p.short_description || "") || description.split("\n")[0] || "";

      const categoryId = Number(p.category_id || categories[0]?.id || 0);
      const categoryIds =
        Array.isArray(p.category_ids) && p.category_ids.length > 0
          ? p.category_ids.map(Number)
          : [categoryId];
      const rootCategoryId = parentLookup.get(categoryId) ?? categoryId;
      const rootCategoryIds = [
        ...new Set(categoryIds.map((cid) => parentLookup.get(cid) ?? cid)),
      ];
      const vibeKey = classifyVibe(p.name, rootCategoryId);
      const lower = String(p.name || "").toLowerCase();

      products.push({
        id: Number(p.id),
        slug: slugify(p.name, p.id),
        name: String(p.name || "").trim(),
        sku: String(p.sku || `EG3-${p.id}`),
        categoryId,
        categoryIds,
        rootCategoryId,
        rootCategoryIds,
        categoryName: nameLookup.get(categoryId) || "EGUL3 Creative Studio",
        vibeKey,
        price,
        salePrice,
        discountPercent,
        currency: "MNT",
        images,
        shortDescription,
        description,
        options: parseOptions(p.options),
        isFeatured: Boolean(p.featured),
        isCourse: lower.includes("сургалт") || categoryId === 62375,
        isCustomOrder:
          lower.includes("захиалг") ||
          lower.includes("нэртэй") ||
          lower.includes("хүссэн үг") ||
          rootCategoryId === 113837,
        isOnSale: salePrice !== null,
        verifiedOrderCount: Number(p.order_verified_count || 0),
        createdAt: p.created_at || new Date().toISOString(),
        updatedAt: p.updated_at || new Date().toISOString(),
      });
    }
  }

  const youtubeVideos = await fetchYoutubeVideos();
  console.log(`[import] Loaded ${youtubeVideos.length} live YouTube videos from EGUL3 channel`);

  const bestsellerIds = [...products]
    .filter((p) => p.images.length > 0)
    .sort(
      (a, b) =>
        b.verifiedOrderCount - a.verifiedOrderCount ||
        Number(b.isFeatured) - Number(a.isFeatured) ||
        Number(b.isCourse) - Number(a.isCourse)
    )
    .slice(0, 8)
    .map((p) => p.id);

  const deliveryOpt = shop.delivery_options?.[0];
  const deliveryFeeMnt = Math.round(Number(deliveryOpt?.delivery_price || 8000));
  const freeDeliveryThresholdMnt = Math.round(Number(deliveryOpt?.delivery_price_limit || 120000));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: String(shop.name || "EGUL3 Creative Studio®").trim(),
      shortName: "EGUL3",
      taglineMn: "☁️ Өнгөлөг, урмын үгстэй хөөрхөн бүтээгдэхүүнүүд | Леттерингийн сургалтууд 🌸",
      description: String(shop.description || "").trim(),
      logo: "/images/egul3-logo.jpg",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "86268525").trim(),
      email: String(shop.email || "info@egul3.com").trim(),
      address: String(shop.address || "Цахим Дэлгүүр · Улаанбаатар").trim(),
      instagramUrl: "https://www.instagram.com/egul3",
      facebookUrl: "https://www.facebook.com/EGUL3N",
      youtubeChannelUrl: `https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`,
      paymentPolicy: String(shop.payment_rule || "").trim(),
      deliveryPolicy: String(shop.delivery_rule || "").trim(),
      termsOfService: String(shop.terms_of_service || "").trim(),
      deliveryProvider: "Буухиа Элч",
      deliveryFeeMnt,
      freeDeliveryThresholdMnt,
      hasQpayReference: Boolean(shop.has_qpay),
    },
    youtubeVideos,
    categories,
    bestsellerIds,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  console.log(
    `[import] Saved ${products.length} products, ${categories.length} root categories, ${youtubeVideos.length} YouTube videos (missingImages=${missingImages}, freeDelivery>=${freeDeliveryThresholdMnt} MNT) -> ${outPath}`
  );
}

run().catch((err) => {
  console.error("[import] FAILED:", err);
  process.exit(1);
});
