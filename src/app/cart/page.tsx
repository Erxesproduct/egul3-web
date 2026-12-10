"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById, getVibeTheme } from "@/lib/catalog";
import { calculateDeliveryFee, FREE_DELIVERY_THRESHOLD_MNT } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart, hydrated } =
    useStore();

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const { feeMnt, freeDeliveryApplied } = calculateDeliveryFee("ub_buuhia", cartSubtotal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-xs font-extrabold text-[#7C3AED]">
            <ShoppingBag className="h-3.5 w-3.5" /> Миний сагс
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
            Худалдан авах сагс 🛍️
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-extrabold text-[#EC4899] underline"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">Ачаалж байна...</div>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-[#EFE7F6] bg-white p-10 text-center">
          <p className="text-4xl">☁️</p>
          <h2 className="mt-3 font-display text-lg font-bold text-[#1F2430]">
            Таны сагс хоосон байна
          </h2>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-xs font-extrabold text-white"
          >
            Дэлгүүр рүү буцах <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity, selectedOption }) => {
              const unitPrice = getEffectivePrice(product);
              const vibe = getVibeTheme(product.vibeKey);
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="sticker-card flex gap-4 rounded-3xl bg-white p-4"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    style={{ backgroundColor: vibe.softBgHex }}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl"
                  >
                    {product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-2xl">
                        {vibe.emoji}
                      </div>
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-sm font-extrabold text-[#1F2430] hover:text-[#8B5CF6] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      {selectedOption && (
                        <p className="mt-0.5 text-xs font-bold text-[#8B5CF6]">{selectedOption}</p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#EFE7F6] bg-[#FFFDF9]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Хасах"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-extrabold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Нэмэх"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-bold text-[#1F2430]">
                          {formatMnt(unitPrice * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, selectedOption)}
                          className="text-[#9CA3AF] hover:text-[#EC4899]"
                          aria-label="Устгах"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border-2 border-[#EFE7F6] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#1F2430]">Захиалгын дүн</h2>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between font-semibold text-[#4B5563]">
                  <span>Барааны дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#4B5563]">
                  <span>Буухиа Элч хүргэлт</span>
                  <span className={freeDeliveryApplied ? "font-extrabold text-[#10B981]" : ""}>
                    {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(feeMnt)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EFE7F6] pt-3 font-display text-xl font-bold text-[#1F2430]">
                  <span>Нийт дүн</span>
                  <span>{formatMnt(cartSubtotal + feeMnt)}</span>
                </div>
              </div>

              {!freeDeliveryApplied && (
                <p className="mt-3 rounded-2xl bg-[#FEF9E7] px-3.5 py-2 text-[11px] font-bold text-[#B45309]">
                  💡 {formatMnt(FREE_DELIVERY_THRESHOLD_MNT - cartSubtotal)} нэмбэл ҮНЭГҮЙ хүргэлт!
                </p>
              )}

              <Link
                href="/checkout"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] py-3.5 text-xs font-extrabold text-white"
              >
                Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
