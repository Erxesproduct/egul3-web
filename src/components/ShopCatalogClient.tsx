"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import {
  VIBE_LIST,
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import type { VibeKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortMode = "featured" | "price_asc" | "price_desc" | "discount";

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category")
    ? Number(searchParams.get("category"))
    : null;
  const initialVibe = (searchParams.get("vibe") as VibeKey | null) ?? null;
  const initialSale = searchParams.get("sale") === "1";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    initialCategory && Number.isFinite(initialCategory) ? initialCategory : null
  );
  const [selectedVibe, setSelectedVibe] = useState<VibeKey | null>(initialVibe);
  const [onlySale, setOnlySale] = useState(initialSale);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rootCategories = useMemo(() => getRootCategories(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  const highestPrice = useMemo(
    () => Math.max(...allProducts.map((p) => getEffectivePrice(p)), 120000),
    [allProducts]
  );
  const effectiveMaxPrice = Math.min(maxPrice, highestPrice);

  const filteredProducts = useMemo(() => {
    const base = selectedCategory ? getProductsInCategory(selectedCategory) : allProducts;
    const q = query.trim().toLowerCase();

    const list = base.filter((p) => {
      const price = getEffectivePrice(p);
      if (price > effectiveMaxPrice) return false;
      if (selectedVibe && p.vibeKey !== selectedVibe) return false;
      if (onlySale && !p.isOnSale) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.shortDescription} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
    } else {
      sorted.sort(
        (a, b) =>
          b.verifiedOrderCount - a.verifiedOrderCount ||
          Number(b.isCourse) - Number(a.isCourse) ||
          Number(b.isFeatured) - Number(a.isFeatured)
      );
    }
    return sorted;
  }, [allProducts, selectedCategory, query, effectiveMaxPrice, selectedVibe, onlySale, sortBy]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedVibe ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (effectiveMaxPrice < highestPrice ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory(null);
    setSelectedVibe(null);
    setOnlySale(false);
    setMaxPrice(highestPrice);
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">
          Ангилал
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              selectedCategory === null
                ? "bg-[#1F2430] text-white"
                : "border border-[#EFE7F6] bg-white text-[#1F2430] hover:bg-[#F3EEFF]"
            }`}
          >
            Бүгд ({allProducts.length})
          </button>
          {rootCategories.map((cat) => {
            const count = getProductsInCategory(cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(active ? null : cat.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#EC4899] text-white"
                    : "border border-[#EFE7F6] bg-white text-[#1F2430] hover:bg-[#FFF0F7]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">
          Төрлөөр шүүх
        </h3>
        <div className="mt-3 space-y-2">
          {VIBE_LIST.map((vibe) => {
            const active = selectedVibe === vibe.key;
            return (
              <button
                key={vibe.key}
                type="button"
                onClick={() => setSelectedVibe(active ? null : vibe.key)}
                style={{
                  backgroundColor: active ? vibe.bgHex : vibe.softBgHex,
                  color: active ? vibe.textOnBg : "#1F2430",
                }}
                className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-extrabold transition"
              >
                <span>
                  {vibe.emoji} {vibe.titleMn}
                </span>
                {active && <span>✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">
            Үнийн хязгаар
          </h3>
          <span className="rounded-full bg-[#FEF9E7] px-2.5 py-0.5 text-xs font-extrabold text-[#B45309]">
            {formatMnt(effectiveMaxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={5000}
          max={highestPrice}
          step={2500}
          value={effectiveMaxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[#EC4899]"
          aria-label="Үнийн дээд хязгаар"
        />
        <div className="mt-1 flex justify-between text-[11px] font-semibold text-[#6B7280]">
          <span>5,000₮</span>
          <span>{formatMnt(highestPrice)}</span>
        </div>
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#FFF0F7] px-3.5 py-2.5">
        <span className="text-xs font-extrabold text-[#1F2430]">🌸 Зөвхөн хямдралтай</span>
        <input
          type="checkbox"
          checked={onlySale}
          onChange={(e) => setOnlySale(e.target.checked)}
          className="h-4 w-4 accent-[#EC4899]"
        />
      </label>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#EFE7F6] bg-white py-2.5 text-xs font-extrabold text-[#1F2430]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Шүүлтүүр цэвэрлэх ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-r from-[#F3EEFF] via-[#FFF0F7] to-[#FEF9E7] border-2 border-[#EFE7F6] p-6 sm:p-9">
        <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#8B5CF6] shadow-xs">
          ☁️ {allProducts.length} бодит бүтээгдэхүүн · egul3.com
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
          EGUL3 Цахим Дэлгүүр 🌸
        </h1>
        <p className="mt-1.5 max-w-2xl text-xs font-semibold text-[#4B5563] sm:text-sm">
          Нэртэй дэвтэр, эгдүүтэй стикер, бийрэн үзэг, захиалгын жааз, Монита баярын багц ба Hand/iPad Lettering сургалтууд.
        </p>
      </div>

      {/* Search + Sort + Mobile Filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Дэвтэр, стикер, бийрэн үзэг, сургалт хайх..."
            className="w-full rounded-full border-2 border-[#EFE7F6] bg-white py-2.5 pr-4 pl-10 text-base sm:text-sm font-semibold text-[#1F2430] placeholder:text-[#9CA3AF] focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-extrabold text-white lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Шүүлтүүр {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Эрэмбэлэх"
            className="rounded-full border-2 border-[#EFE7F6] bg-white px-4 py-2 text-base sm:text-xs font-extrabold text-[#1F2430] focus:outline-none"
          >
            <option value="featured">Эрэлттэй & Онцлох</option>
            <option value="price_asc">Үнэ: Багаас их рүү</option>
            <option value="price_desc">Үнэ: Ихээс бага руу</option>
            <option value="discount">Хямдрал ихтэй</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-3xl border-2 border-[#EFE7F6] bg-white p-5">
            {renderFilterControls()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs font-bold text-[#6B7280]">
            <span>Нийт {filteredProducts.length} бүтээгдэхүүн олдлоо</span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-extrabold text-[#EC4899] underline"
              >
                Бүгдийг харах
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-10 text-center">
              <p className="text-4xl">☁️</p>
              <h2 className="mt-3 font-display text-lg font-bold text-[#1F2430]">
                Тохирох бүтээгдэхүүн олдсонгүй
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#8B5CF6] px-6 py-2.5 text-xs font-extrabold text-white"
              >
                Бүх бүтээгдэхүүн харах
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#1F2430]/45 lg:hidden">
          <div className="flex h-[100dvh] w-[88vw] max-w-sm flex-col bg-[#FFFDF9]">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-5 py-4 text-white">
              <h2 className="font-display text-sm font-bold">
                Шүүлтүүр ({filteredProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
            <div className="border-t border-[#EFE7F6] bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-full bg-[#1F2430] py-3 text-xs font-extrabold text-white"
              >
                {filteredProducts.length} бүтээгдэхүүн харах
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
