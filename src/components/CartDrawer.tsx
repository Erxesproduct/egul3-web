"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById, getVibeTheme } from "@/lib/catalog";
import { FREE_DELIVERY_THRESHOLD_MNT } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD_MNT) * 100));

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#1F2430]/45 backdrop-blur-xs">
      <button
        type="button"
        className="flex-1"
        onClick={() => setCartDrawerOpen(false)}
        aria-label="Хаах"
      />
      <div className="flex h-[100dvh] w-[90vw] max-w-md flex-col bg-[#FFFDF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE7F6] bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            <h2 className="font-display text-base font-bold">
              Миний сагс ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"
            aria-label="Хаах"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress Bar (120,000 MNT) */}
        <div className="border-b border-[#EFE7F6] bg-[#FEF9E7] px-5 py-3">
          <p className="text-[11px] font-extrabold text-[#1F2430]">
            {remainingForFree === 0
              ? "🎉 Баяр хүргэе! Таны захиалга ҮНЭГҮЙ ХҮРГЭЛТ авлаа!"
              : `🚚 Үнэгүй хүргэлт авахад ${formatMnt(remainingForFree)} дутуу байна (120,000₮+)`}
          </p>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] transition-all duration-300"
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-4xl">☁️</p>
              <p className="mt-2 font-display text-lg font-bold text-[#1F2430]">
                Таны сагс хоосон байна
              </p>
              <p className="mt-1 text-xs font-semibold text-[#6B7280]">
                Өнгөлөг дэвтэр, эгдүүтэй стикер болон леттерингийн сургалтаас сонгоорой 🌸
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-xs font-extrabold text-white"
              >
                Дэлгүүр үзэх <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map(({ product, quantity, selectedOption }) => {
                const unitPrice = getEffectivePrice(product);
                const vibe = getVibeTheme(product.vibeKey);
                return (
                  <div
                    key={`${product.id}-${selectedOption || ""}`}
                    className="flex gap-3 rounded-2xl border-2 border-[#EFE7F6] bg-white p-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      style={{ backgroundColor: vibe.softBgHex }}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-xl"
                    >
                      {product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xl">
                          {vibe.emoji}
                        </div>
                      )}
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-2 text-xs font-extrabold text-[#1F2430]"
                        >
                          {product.name}
                        </Link>
                        {selectedOption && (
                          <p className="mt-0.5 line-clamp-1 text-[11px] font-bold text-[#8B5CF6]">
                            {selectedOption}
                          </p>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#EFE7F6] bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Хасах"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-extrabold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Нэмэх"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-extrabold text-[#1F2430]">
                            {formatMnt(unitPrice * quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, selectedOption)}
                            className="text-[#9CA3AF] hover:text-[#EC4899]"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#EFE7F6] bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#6B7280]">Барааны дүн</span>
              <span className="font-display text-xl font-bold text-[#1F2430]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center rounded-full border-2 border-[#EFE7F6] py-2.5 text-xs font-extrabold text-[#1F2430]"
              >
                Сагс харах
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] py-2.5 text-xs font-extrabold text-white"
              >
                Захиалах <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
