import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, PlayCircle, Youtube } from "lucide-react";
import {
  catalog,
  formatMnt,
  getCoursesAndLettering,
  getEffectivePrice,
  getProductById,
  getYoutubeVideos,
} from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Леттеринг Сургалт & YouTube Бичлэгүүд | EGUL3 Creative Studio®",
  description:
    "Hand Lettering & iPad Lettering цахим сургалтууд, бийрэн үзэг болон EGUL3 Creative Studio-ийн YouTube хичээлийн бичлэгүүд.",
};

export default function CoursesPage() {
  const videos = getYoutubeVideos();
  const letteringProducts = getCoursesAndLettering();

  return (
    <div>
      {/* Header */}
      <section className="border-b-2 border-[#EFE7F6] bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1 text-xs font-extrabold">
            <PlayCircle className="h-4 w-4" /> EGUL3 Lettering Academy & YouTube
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Урнаар бичиж суръя — Сургалт & Бичлэгүүд ✒️🎬
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-semibold text-white/95 sm:text-base">
            Cengdukei багшийн Hand Lettering болон iPad Lettering цахим сургалтуудын танилцуулга бичлэгүүдийг үзээд, сургалт болон бийрэн үзгээ шууд захиалаарай!
          </p>
          <a
            href={catalog.shop.youtubeChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#EF4444] shadow-sm hover:bg-[#FFF0F7]"
          >
            <Youtube className="h-4 w-4" /> EGUL3 YouTube сувагт нэгдэх
          </a>
        </div>
      </section>

      {/* All 3 Embedded Real YouTube Videos */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#1F2430] sm:text-3xl">
          🎬 EGUL3 YouTube Бичлэгүүд ({videos.length})
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {videos.map((v) => {
            const linked = getProductById(v.linkedProductId);
            return (
              <article
                key={v.videoId}
                className="sticker-card flex flex-col overflow-hidden rounded-3xl bg-white"
              >
                <div className="aspect-video bg-[#1F2430]">
                  <iframe
                    src={`${v.embedUrl}?rel=0&modestbranding=1`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-[#8B5CF6]">
                    <span>{v.tagMn}</span>
                    <span>{v.views.toLocaleString("en-US")} үзэлт</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#1F2430]">
                    {v.title}
                  </h3>
                  {v.description && (
                    <p className="mt-2 line-clamp-3 text-xs text-[#6B7280]">{v.description}</p>
                  )}

                  {linked && (
                    <div className="mt-auto pt-4">
                      <Link
                        href={`/products/${linked.slug}`}
                        className="flex items-center justify-between rounded-2xl bg-[#F3EEFF] px-4 py-3 text-xs font-extrabold text-[#6D28D9] transition hover:bg-[#8B5CF6] hover:text-white"
                      >
                        <span className="truncate pr-2">
                          {linked.name} · {formatMnt(getEffectivePrice(linked))}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Courses, Workbooks & Brush Pens */}
      <section className="border-t-2 border-[#EFE7F6] bg-white/85 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#1F2430] sm:text-3xl">
            ✒️ Сургалт, Сурах Бичиг & Бийрэн Үзгүүд ({letteringProducts.length})
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {letteringProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
