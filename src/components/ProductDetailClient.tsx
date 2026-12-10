"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Youtube,
} from "lucide-react";
import {
  catalog,
  formatMnt,
  getEffectivePrice,
  getVibeTheme,
  getYoutubeVideos,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: ProductRecord;
  related: ProductRecord[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );
  const [customNote, setCustomNote] = useState("");

  const vibe = getVibeTheme(product.vibeKey);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const wishlisted = isWishlisted(product.id);
  const matchingVideo = getYoutubeVideos().find((v) => v.linkedProductId === product.id);

  const handleAdd = () => {
    const finalOption =
      customNote.trim() && product.isCustomOrder
        ? `${selectedOption ? `${selectedOption} · ` : ""}Бичүүлэх үг: ${customNote.trim()}`
        : selectedOption;
    addToCart(product.id, quantity, finalOption, true);
  };

  return (
    <div className="pb-24 lg:pb-14">
      {/* Top Strip */}
      <div
        style={{ backgroundColor: vibe.softBgHex }}
        className="border-b border-[#EFE7F6] py-3"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1F2430] hover:text-[#EC4899]"
          >
            <ArrowLeft className="h-4 w-4" /> Дэлгүүр рүү буцах
          </Link>
          <span className="text-xs font-extrabold text-[#8B5CF6]">
            {vibe.emoji} {product.categoryName}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div
              style={{ backgroundColor: vibe.softBgHex }}
              className="relative aspect-square overflow-hidden rounded-[2rem] border-2 border-[#EFE7F6] bg-white shadow-sm"
            >
              {product.images[activeImage] ? (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-6xl">{vibe.emoji}</div>
              )}

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {hasDiscount && product.discountPercent && (
                  <span className="rounded-full bg-[#EC4899] px-3 py-1 text-xs font-extrabold text-white">
                    -{product.discountPercent}% ХЯМДРАЛ
                  </span>
                )}
                {product.isCourse && (
                  <span className="rounded-full bg-[#8B5CF6] px-3 py-1 text-xs font-extrabold text-white">
                    🎬 Цахим / Танхимын сургалт
                  </span>
                )}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                      activeImage === idx
                        ? "border-[#EC4899] ring-2 ring-[#FBCFE8]"
                        : "border-[#EFE7F6] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Embedded YouTube Preview if this product has an official EGUL3 video */}
            {matchingVideo && (
              <div className="mt-6 rounded-3xl border-2 border-[#EFE7F6] bg-white p-4">
                <p className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-[#EF4444]">
                  <Youtube className="h-4 w-4" /> Танилцуулга бичлэг үзэх
                </p>
                <div className="aspect-video overflow-hidden rounded-2xl bg-[#1F2430]">
                  <iframe
                    src={`${matchingVideo.embedUrl}?rel=0&modestbranding=1`}
                    title={matchingVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ backgroundColor: vibe.softBgHex }}
                className="rounded-full px-3 py-1 text-xs font-extrabold text-[#1F2430]"
              >
                {vibe.emoji} {product.categoryName}
              </span>
              <span className="text-xs font-bold text-[#9CA3AF]">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#1F2430] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-[#EC4899] sm:text-4xl">
                {formatMnt(price)}
              </span>
              {hasDiscount && (
                <span className="text-lg font-semibold text-[#9CA3AF] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            {/* Product Options */}
            {product.options.length > 0 && (
              <div className="mt-5 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-extrabold text-[#1F2430]">{opt.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setSelectedOption(val)}
                          className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition ${
                            selectedOption === val
                              ? "border-[#8B5CF6] bg-[#8B5CF6] text-white"
                              : "border-[#EFE7F6] bg-white text-[#1F2430]"
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Custom Lettering Note Input for Custom Orders */}
            {product.isCustomOrder && (
              <label className="mt-5 block rounded-2xl border-2 border-[#DDD6FE] bg-[#F3EEFF]/60 p-4">
                <span className="text-xs font-extrabold text-[#6D28D9]">
                  ✍️ Бичүүлэх нэр эсвэл урмын үгээ бичээрэй (заавал биш):
                </span>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Жишээ: Анужин ✨ Санаагаа бодит болго"
                  className="mt-2 w-full rounded-xl border border-[#C4B5FD] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#1F2430]"
                />
              </label>
            )}

            {/* Quantity + Add */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border-2 border-[#EFE7F6] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-l-full hover:bg-[#FFF0F7]"
                  aria-label="Тоо хасах"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-extrabold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-r-full hover:bg-[#FFF0F7]"
                  aria-label="Тоо нэмэх"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-6 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:opacity-95"
              >
                <ShoppingBag className="h-4 w-4" />
                Сагсанд нэмэх · {formatMnt(price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
                  wishlisted
                    ? "border-[#EC4899] bg-[#EC4899] text-white"
                    : "border-[#EFE7F6] bg-white text-[#1F2430]"
                }`}
                aria-label="Дуртай"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Delivery & Trust */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#EFE7F6] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#1F2430]">
                  <Truck className="h-4 w-4 text-[#8B5CF6]" /> Буухиа Элч хүргэлт
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  УБ 48–72ц (8,000₮). 120,000₮-с дээш ҮНЭГҮЙ!
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#EFE7F6] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#1F2430]">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" /> QPay & eBarimt
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Монголын бүх банкны апп · Утас: {catalog.shop.phone}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-7 rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">
                Дэлгэрэнгүй мэдээлэл
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#374151]">
                {product.description || product.shortDescription || product.name}
              </p>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-14 sm:mt-20">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#EC4899]">
                  Танд бас таалагдах 🌸
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#1F2430] sm:text-3xl">
                  Хослуулж авах хөөрхөн бүтээгдэхүүнүүд
                </h2>
              </div>
              <Link href="/shop" className="text-xs font-extrabold text-[#8B5CF6] underline">
                Бүгдийг үзэх →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Add Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#EFE7F6] bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#6B7280]">{product.name}</p>
            <p className="font-display text-base font-bold text-[#EC4899]">
              {formatMnt(price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-5 py-2.5 text-xs font-extrabold text-white"
          >
            <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
          </button>
        </div>
      </div>
    </div>
  );
}
