"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, ShoppingBag, Sparkles, Youtube } from "lucide-react";
import {
  catalog,
  formatMnt,
  getEffectivePrice,
  getProductById,
  getYoutubeVideos,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function StudioVideoHero() {
  const videos = getYoutubeVideos();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(videos[0]?.videoId ?? null);
  const { addToCart } = useStore();

  const activeVideo = videos[activeIdx] ?? videos[0];
  const linkedProduct = activeVideo ? getProductById(activeVideo.linkedProductId) : undefined;

  return (
    <section className="relative overflow-hidden border-b-2 border-[#EFE7F6] bg-gradient-to-br from-[#FFF0F7] via-[#FFFDF9] to-[#F3EEFF]">
      {/* Playful Floating Pastel Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#FBCFE8]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#DDD6FE]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Studio Intro */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FBCFE8] bg-white px-4 py-1.5 text-xs font-extrabold text-[#EC4899] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" /> EGUL3 Creative Studio® ☁️
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.18] text-[#1F2430] sm:text-5xl">
              Өнгөлөг урмын үгс &{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] bg-clip-text text-transparent">
                Леттерингийн
              </span>{" "}
              ертөнц 🌸
            </h1>

            <p className="mt-4 text-sm font-semibold leading-relaxed text-[#4B5563] sm:text-base">
              Гараар бичсэн нэртэй дэвтэр, эгдүүтэй стикер, бийрэн үзэг, захиалгын жааз болон
              Cengdukei багшийн Hand & iPad Lettering сургалтууд нэг дор!
            </p>

            {/* Quick Vibe Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/shop?vibe=lettering"
                className="rounded-full bg-[#F3EEFF] px-3.5 py-1.5 text-xs font-extrabold text-[#7C3AED] hover:bg-[#8B5CF6] hover:text-white"
              >
                ✒️ Сургалт & Бийрэн үзэг
              </Link>
              <Link
                href="/shop?vibe=notebooks"
                className="rounded-full bg-[#FEF9E7] px-3.5 py-1.5 text-xs font-extrabold text-[#B45309] hover:bg-[#F59E0B] hover:text-white"
              >
                📒 Урмын үгтэй дэвтэр
              </Link>
              <Link
                href="/shop?vibe=stickers"
                className="rounded-full bg-[#FFF0F7] px-3.5 py-1.5 text-xs font-extrabold text-[#DB2777] hover:bg-[#EC4899] hover:text-white"
              >
                🌸 Стикер багц
              </Link>
              <Link
                href="/shop?vibe=custom"
                className="rounded-full bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-extrabold text-[#2563EB] hover:bg-[#3B82F6] hover:text-white"
              >
                🖼️ Захиалгын жааз
              </Link>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F2430] px-6 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:bg-[#8B5CF6]"
              >
                Бүх {catalog.products.length} бүтээгдэхүүн <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#EC4899] bg-white px-5 py-3 text-xs font-extrabold text-[#EC4899] transition hover:bg-[#FFF0F7]"
              >
                <Youtube className="h-4 w-4" /> Бүх бичлэг & Сургалт
              </Link>
            </div>
          </div>

          {/* Right Live YouTube Studio Cinema Stage */}
          <div className="lg:col-span-7">
            {activeVideo && (
              <div className="rounded-[2rem] border-2 border-[#EFE7F6] bg-white p-3.5 shadow-xl sm:p-5">
                {/* Video Switcher Tabs */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {videos.map((v, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <button
                          key={v.videoId}
                          type="button"
                          onClick={() => {
                            setActiveIdx(idx);
                            setPlayingId(v.videoId);
                          }}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition ${
                            active
                              ? "bg-[#EC4899] text-white shadow-xs"
                              : "bg-[#F3EEFF] text-[#6D28D9] hover:bg-[#DDD6FE]"
                          }`}
                        >
                          <Play className="h-3 w-3 fill-current" />
                          {v.tagMn}
                        </button>
                      );
                    })}
                  </div>
                  <a
                    href={catalog.shop.youtubeChannelUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden shrink-0 items-center gap-1 text-[11px] font-extrabold text-[#EF4444] hover:underline sm:inline-flex"
                  >
                    <Youtube className="h-3.5 w-3.5" /> YouTube суваг
                  </a>
                </div>

                {/* Embedded Real EGUL3 YouTube Player */}
                <div className="relative aspect-video overflow-hidden rounded-2xl border-2 border-[#EFE7F6] bg-[#1F2430]">
                  {playingId === activeVideo.videoId ? (
                    <iframe
                      key={activeVideo.videoId}
                      src={`${activeVideo.embedUrl}?rel=0&modestbranding=1`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(activeVideo.videoId)}
                      className="group relative h-full w-full"
                    >
                      <img
                        src={activeVideo.thumbnailUrl}
                        alt={activeVideo.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EC4899] text-white shadow-lg transition group-hover:scale-110">
                          <Play className="h-7 w-7 fill-current ml-0.5" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                {/* Video Title + Linked Course/Product Strip */}
                <div className="mt-3.5 flex flex-col gap-3 rounded-2xl bg-[#FFFDF9] p-3.5 border border-[#EFE7F6] sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8B5CF6]">
                      🎬 EGUL3 YouTube · {activeVideo.views.toLocaleString("en-US")} үзэлт
                    </p>
                    <p className="truncate font-display text-sm font-bold text-[#1F2430] sm:text-base">
                      {activeVideo.title}
                    </p>
                  </div>

                  {linkedProduct && (
                    <div className="flex shrink-0 items-center gap-2.5">
                      <Link
                        href={`/products/${linkedProduct.slug}`}
                        className="text-right hover:underline"
                      >
                        <span className="block max-w-[140px] truncate text-[11px] font-bold text-[#4B5563]">
                          {linkedProduct.name}
                        </span>
                        <span className="block text-xs font-extrabold text-[#EC4899]">
                          {formatMnt(getEffectivePrice(linkedProduct))}
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(linkedProduct.id, 1, undefined, true)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#EC4899]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Авах
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
