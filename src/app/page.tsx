import React from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import {
  catalog,
  getBestsellers,
  getCoursesAndLettering,
  getProductsByVibe,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import { StudioVideoHero } from "@/components/StudioVideoHero";
import { ProductCard } from "@/components/ProductCard";
import { LetteringStudioWidget } from "@/components/LetteringStudioWidget";

const PASTEL_STYLES = [
  { bg: "#FFF0F7", border: "#FBCFE8", accent: "#DB2777" },
  { bg: "#F3EEFF", border: "#DDD6FE", accent: "#7C3AED" },
  { bg: "#FEF9E7", border: "#FDE68A", accent: "#B45309" },
  { bg: "#ECFDF5", border: "#A7F3D0", accent: "#047857" },
  { bg: "#EFF6FF", border: "#BFDBFE", accent: "#2563EB" },
  { bg: "#FFF1F2", border: "#FECDD3", accent: "#E11D48" },
];

export default function HomePage() {
  const rootCategories = getRootCategories();
  const bestsellers = getBestsellers(8);
  const letteringProducts = getCoursesAndLettering().slice(0, 4);
  const stickerProducts = getProductsByVibe("stickers").slice(0, 4);

  return (
    <div>
      {/* 1. Hero with Live Embedded EGUL3 YouTube Videos */}
      <StudioVideoHero />

      {/* 2. 6 Pastel Category Bento Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F7] px-3.5 py-1 text-[11px] font-extrabold text-[#EC4899]">
              <Sparkles className="h-3.5 w-3.5" /> 6 Үндсэн Ангилал
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
              Өөрт таалагдах ертөнцөө сонгоорой ☁️
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-extrabold text-[#8B5CF6] underline underline-offset-4"
          >
            Бүх {catalog.products.length} бүтээгдэхүүн →
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
          {rootCategories.map((cat, idx) => {
            const st = PASTEL_STYLES[idx % PASTEL_STYLES.length];
            const items = getProductsInCategory(cat.id);
            const cover = cat.image || items.find((i) => i.images[0])?.images[0];
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                style={{ backgroundColor: st.bg, borderColor: st.border }}
                className="group flex items-center justify-between gap-3 rounded-3xl border-2 p-4 transition hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="min-w-0">
                  <span
                    style={{ color: st.accent }}
                    className="text-[11px] font-extrabold uppercase tracking-wider"
                  >
                    {items.length} төрөл
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#1F2430] sm:text-xl">
                    {cat.name}
                  </h3>
                  <span
                    style={{ color: st.accent }}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold"
                  >
                    Үзэх <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                {cover && (
                  <div className="h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-sm sm:h-22 sm:w-22">
                    <img
                      src={cover}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Bestsellers */}
      <section className="border-y-2 border-[#EFE7F6] bg-white/85 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#FEF9E7] px-3.5 py-1 text-[11px] font-extrabold text-[#B45309]">
                ⭐ Хамгийн эрэлттэй
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
                Онцлох бүтээгдэхүүнүүд 🌸
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#1F2430] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#8B5CF6]"
            >
              Дэлгүүр үзэх <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Custom Name & Quote Lettering Studio */}
      <LetteringStudioWidget />

      {/* 5. Lettering Courses & Brush Pens */}
      {letteringProducts.length > 0 && (
        <section className="border-t-2 border-[#EFE7F6] bg-[#F3EEFF]/60 py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#7C3AED]">
                  <PlayCircle className="h-3.5 w-3.5" /> Cengdukei Леттеринг Сургалт
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
                  Урнаар бичиж суръя ✒️
                </h2>
              </div>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#8B5CF6] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#EC4899]"
              >
                Бүх сургалт & Бичлэг <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {letteringProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Cute Stickers Section */}
      {stickerProducts.length > 0 && (
        <section className="border-t-2 border-[#EFE7F6] bg-[#FFF0F7]/55 py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#EC4899]">
                  ❤️ Эгдүүтэй стикер дэлгүүр
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
                  Дэвтэр, утас, ноутбукээ чимэглээрэй ✨
                </h2>
              </div>
              <Link
                href="/shop?vibe=stickers"
                className="text-xs font-extrabold text-[#EC4899] underline"
              >
                Бүх стикерүүд →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {stickerProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
