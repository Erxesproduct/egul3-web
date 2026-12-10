"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getVibeTheme } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

function QuickViewContent({
  product,
  onClose,
}: {
  product: ProductRecord;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );
  const price = getEffectivePrice(product);
  const vibe = getVibeTheme(product.vibeKey);

  return (
    <div className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-[2rem] border-2 border-[#EFE7F6] bg-[#FFFDF9] shadow-2xl sm:grid-cols-2">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1F2430] shadow"
        aria-label="Хаах"
      >
        <X className="h-4 w-4" />
      </button>

      <div style={{ backgroundColor: vibe.softBgHex }} className="aspect-square">
        {product.images[0] ? (
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">{vibe.emoji}</div>
        )}
      </div>

      <div className="flex flex-col p-6">
        <span
          style={{ backgroundColor: vibe.softBgHex }}
          className="inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold text-[#1F2430]"
        >
          {vibe.emoji} {product.categoryName}
        </span>
        <h3 className="mt-2 font-display text-lg font-bold text-[#1F2430]">{product.name}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="font-display text-xl font-bold text-[#EC4899]">{formatMnt(price)}</p>
          {product.salePrice !== null && product.salePrice < product.price && (
            <p className="text-xs font-semibold text-[#9CA3AF] line-through">
              {formatMnt(product.price)}
            </p>
          )}
        </div>

        <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-[#4B5563]">
          {product.shortDescription || product.description}
        </p>

        {product.options.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-extrabold text-[#1F2430]">{product.options[0].name}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.options[0].values.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSelectedOption(v)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${
                    selectedOption === v
                      ? "border-[#8B5CF6] bg-[#8B5CF6] text-white"
                      : "border-[#EFE7F6] bg-white text-[#1F2430]"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <button
            type="button"
            onClick={() => {
              addToCart(product.id, 1, selectedOption, true);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] py-3 text-xs font-extrabold text-white"
          >
            <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
          </button>
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="text-center text-xs font-extrabold text-[#8B5CF6] underline"
          >
            Дэлгэрэнгүй үзэх →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1F2430]/50 p-4 backdrop-blur-xs">
      <QuickViewContent
        key={quickViewProduct.id}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
