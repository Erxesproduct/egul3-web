import rawCatalog from "@/data/catalog.json";
import type {
  CatalogData,
  CategoryNode,
  ProductRecord,
  VibeKey,
  YoutubeVideoRecord,
} from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export interface VibeTheme {
  key: VibeKey;
  emoji: string;
  titleMn: string;
  bgHex: string;
  softBgHex: string;
  textOnBg: string;
}

export const VIBE_THEMES: Record<VibeKey, VibeTheme> = {
  lettering: {
    key: "lettering",
    emoji: "✒️",
    titleMn: "Леттеринг & Сургалт",
    bgHex: "#8B5CF6",
    softBgHex: "#F3EEFF",
    textOnBg: "#FFFFFF",
  },
  notebooks: {
    key: "notebooks",
    emoji: "📒",
    titleMn: "Урмын Үгтэй Дэвтэр",
    bgHex: "#F59E0B",
    softBgHex: "#FEF9E7",
    textOnBg: "#1F2430",
  },
  stickers: {
    key: "stickers",
    emoji: "🌸",
    titleMn: "Эгдүүтэй Стикер",
    bgHex: "#EC4899",
    softBgHex: "#FFF0F7",
    textOnBg: "#FFFFFF",
  },
  custom: {
    key: "custom",
    emoji: "🖼️",
    titleMn: "Захиалгын Бүтээл",
    bgHex: "#3B82F6",
    softBgHex: "#EFF6FF",
    textOnBg: "#FFFFFF",
  },
  seasonal: {
    key: "seasonal",
    emoji: "🎄",
    titleMn: "Баярын & Монита Багц",
    bgHex: "#10B981",
    softBgHex: "#ECFDF5",
    textOnBg: "#FFFFFF",
  },
  gifts: {
    key: "gifts",
    emoji: "💌",
    titleMn: "Ил Захидал & Сувенир",
    bgHex: "#FB7185",
    softBgHex: "#FFF1F2",
    textOnBg: "#FFFFFF",
  },
};

export const VIBE_LIST: VibeTheme[] = [
  VIBE_THEMES.lettering,
  VIBE_THEMES.notebooks,
  VIBE_THEMES.stickers,
  VIBE_THEMES.custom,
  VIBE_THEMES.seasonal,
  VIBE_THEMES.gifts,
];

export function getVibeTheme(key: VibeKey): VibeTheme {
  return VIBE_THEMES[key] || VIBE_THEMES.gifts;
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) return getProductById(numeric);
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailing = Number(param.split("-").pop());
  if (Number.isInteger(trailing) && trailing > 0) return getProductById(trailing);
  return undefined;
}

export function getRootCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getYoutubeVideos(): YoutubeVideoRecord[] {
  return catalog.youtubeVideos;
}

export function getProductsInCategory(categoryId: number): ProductRecord[] {
  return catalog.products.filter(
    (p) =>
      p.categoryId === categoryId ||
      p.categoryIds.includes(categoryId) ||
      p.rootCategoryId === categoryId ||
      p.rootCategoryIds.includes(categoryId)
  );
}

export function getProductsByVibe(vibe: VibeKey): ProductRecord[] {
  return catalog.products.filter((p) => p.vibeKey === vibe);
}

export function getCoursesAndLettering(): ProductRecord[] {
  return catalog.products.filter((p) => p.isCourse || p.vibeKey === "lettering");
}

export function getBestsellers(limit = 8): ProductRecord[] {
  const byId = new Map(catalog.products.map((p) => [p.id, p]));
  return catalog.bestsellerIds
    .map((id) => byId.get(id))
    .filter((p): p is ProductRecord => Boolean(p))
    .slice(0, limit);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return catalog.products
    .filter((p) => p.id !== product.id && p.images.length > 0)
    .sort((a, b) => {
      const aScore =
        (a.vibeKey === product.vibeKey ? 3 : 0) +
        (a.rootCategoryId === product.rootCategoryId ? 1 : 0);
      const bScore =
        (b.vibeKey === product.vibeKey ? 3 : 0) +
        (b.rootCategoryId === product.rootCategoryId ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
