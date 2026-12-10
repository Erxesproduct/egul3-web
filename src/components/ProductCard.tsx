"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, PlayCircle, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice, getVibeTheme } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const vibe = getVibeTheme(product.vibeKey);

  return (
    <article className="sticker-card group flex h-full flex-col overflow-hidden rounded-3xl">
      {/* Image */}
      <div
        style={{ backgroundColor: vibe.softBgHex }}
        className="relative aspect-square overflow-hidden"
      >
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-1 text-center p-4">
              <span className="text-3xl">{vibe.emoji}</span>
              <span className="font-display text-xs font-bold text-[#6B7280]">EGUL3 Studio</span>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-col gap-1">
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full bg-[#EC4899] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
              -{product.discountPercent}%
            </span>
          )}
          {product.isCourse && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#8B5CF6] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
              <PlayCircle className="h-3 w-3" /> Сургалт
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Дуртай"
            className={`flex h-8 w-8 items-center justify-center rounded-full shadow-xs transition ${
              wishlisted
                ? "bg-[#EC4899] text-white"
                : "bg-white/90 text-[#1F2430] hover:bg-white"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Түргэн харах"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F2430] shadow-xs transition hover:bg-white sm:flex"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <span
          style={{ backgroundColor: vibe.softBgHex, color: "#1F2430" }}
          className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
        >
          {vibe.emoji} {product.categoryName}
        </span>

        <Link
          href={`/products/${product.slug}`}
          className="mt-2 line-clamp-2 text-xs font-extrabold leading-snug text-[#1F2430] transition group-hover:text-[#8B5CF6] sm:text-sm"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="font-display text-sm font-bold text-[#1F2430] sm:text-base">
              {formatMnt(price)}
            </p>
            {hasDiscount && (
              <p className="text-[11px] font-semibold text-[#9CA3AF] line-through">
                {formatMnt(product.price)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, undefined, true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1F2430] px-3 text-[11px] font-extrabold text-white transition hover:bg-[#EC4899]"
            aria-label={`${product.name} сагсанд нэмэх`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Авах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
