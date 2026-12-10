"use client";

import React, { useState } from "react";
import { PenTool, ShoppingBag, Sparkles } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const PAPER_THEMES = [
  { key: "blossom", label: "🌸 Сакура", bg: "#FFF0F7", ink: "#BE185D", border: "#F9A8D4" },
  { key: "lavender", label: "☁️ Лаванда", bg: "#F3EEFF", ink: "#6D28D9", border: "#C4B5FD" },
  { key: "butter", label: "☀️ Нарлаг", bg: "#FEF9E7", ink: "#B45309", border: "#FCD34D" },
  { key: "mint", label: "🌿 Гаа", bg: "#ECFDF5", ink: "#047857", border: "#6EE7B7" },
];

const SAMPLE_QUOTES = [
  "Санаагаа Бодит Болго ✨",
  "Чи чадна, битгий бууж өг 🌸",
  "Өнөөдөр гайхалтай өдөр ☁️",
  "Хайрт ээждээ 💖",
];

export function LetteringStudioWidget() {
  const [customText, setCustomText] = useState("Санаагаа Бодит Болго ✨");
  const [themeKey, setThemeKey] = useState(PAPER_THEMES[0].key);
  const [itemType, setItemType] = useState<"notebook" | "frame">("notebook");
  const { addToCart } = useStore();

  const theme = PAPER_THEMES.find((t) => t.key === themeKey) ?? PAPER_THEMES[0];
  const notebookProduct = getProductById(1008197) ?? getProductById(65356);
  const frameProduct = getProductById(422837) ?? getProductById(148050);
  const activeProduct = itemType === "notebook" ? notebookProduct : frameProduct;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-[2.2rem] border-2 border-[#EFE7F6] bg-white p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3.5 py-1 text-[11px] font-extrabold text-[#7C3AED]">
              <PenTool className="h-3.5 w-3.5" /> Захиалгын Леттеринг Студи
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
              Өөрийн нэр эсвэл урмын үгээ бичээд үзээрэй ✍️
            </h2>
            <p className="mt-2 text-xs font-semibold text-[#6B7280] sm:text-sm">
              EGUL3 Creative Studio таны хүссэн нэр, урмын үгийг гараар уран бичиж А5 нэртэй дэвтэр болон бэлгийн жаазан дээр урлаж өгдөг.
            </p>

            {/* Product Type Toggle */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setItemType("notebook")}
                className={`rounded-2xl border-2 px-4 py-3 text-left transition ${
                  itemType === "notebook"
                    ? "border-[#EC4899] bg-[#FFF0F7]"
                    : "border-[#EFE7F6] bg-white"
                }`}
              >
                <p className="text-xs font-extrabold text-[#1F2430]">📒 Нэртэй А5 дэвтэр</p>
                {notebookProduct && (
                  <p className="mt-0.5 text-xs font-bold text-[#EC4899]">
                    {formatMnt(getEffectivePrice(notebookProduct))}
                  </p>
                )}
              </button>
              <button
                type="button"
                onClick={() => setItemType("frame")}
                className={`rounded-2xl border-2 px-4 py-3 text-left transition ${
                  itemType === "frame"
                    ? "border-[#8B5CF6] bg-[#F3EEFF]"
                    : "border-[#EFE7F6] bg-white"
                }`}
              >
                <p className="text-xs font-extrabold text-[#1F2430]">🖼️ Захиалгын жааз</p>
                {frameProduct && (
                  <p className="mt-0.5 text-xs font-bold text-[#8B5CF6]">
                    {formatMnt(getEffectivePrice(frameProduct))}
                  </p>
                )}
              </button>
            </div>

            {/* Text Input */}
            <label className="mt-4 block">
              <span className="text-xs font-extrabold text-[#1F2430]">Бичүүлэх нэр / урмын үг:</span>
              <input
                type="text"
                maxLength={48}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Жишээ: Анужин ✨ Санаагаа бодит болго"
                className="mt-1.5 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-4 py-3 text-base sm:text-sm font-bold text-[#1F2430] focus:border-[#8B5CF6] focus:outline-none"
              />
            </label>

            {/* Quick Quote Chips */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SAMPLE_QUOTES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setCustomText(q)}
                  className="rounded-full bg-[#FFFDF9] border border-[#EFE7F6] px-3 py-1 text-[11px] font-bold text-[#4B5563] hover:border-[#EC4899] hover:text-[#EC4899]"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Paper Color Theme */}
            <div className="mt-4 flex flex-wrap gap-2">
              {PAPER_THEMES.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setThemeKey(t.key)}
                  style={{ backgroundColor: t.bg, borderColor: themeKey === t.key ? t.ink : t.border }}
                  className="rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold text-[#1F2430]"
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeProduct && (
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    activeProduct.id,
                    1,
                    `Бичүүлэх үг: ${customText.trim() || "Санаагаа Бодит Болго"} (${theme.label})`,
                    true
                  )
                }
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-6 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:opacity-95"
              >
                <ShoppingBag className="h-4 w-4" />
                Энэ үгээр захиалах · {formatMnt(getEffectivePrice(activeProduct))}
              </button>
            )}
          </div>

          {/* Right Live Pastel Mockup Card */}
          <div className="lg:col-span-6">
            <div
              style={{ backgroundColor: theme.bg, borderColor: theme.border }}
              className="relative flex min-h-[320px] flex-col items-center justify-center rounded-[2rem] border-2 border-dashed p-8 text-center transition-colors duration-300 sm:min-h-[380px]"
            >
              <div
                className={`relative flex w-full max-w-xs flex-col items-center justify-center rounded-3xl bg-white p-8 shadow-xl ${
                  itemType === "frame"
                    ? "border-[10px] border-[#1F2430] aspect-[4/5]"
                    : "border-l-[14px] border-l-[#EC4899] border-2 border-[#EFE7F6] aspect-[3/4]"
                }`}
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EEFF] px-3 py-0.5 text-[10px] font-extrabold text-[#7C3AED]">
                  <Sparkles className="h-3 w-3" /> EGUL3 Hand Lettering
                </span>
                <p
                  style={{ color: theme.ink }}
                  className="mt-6 break-words font-display text-2xl font-bold leading-snug italic sm:text-3xl"
                >
                  {customText || "Санаагаа Бодит Болго ✨"}
                </p>
                <div className="mt-8 border-t border-dashed border-[#EFE7F6] pt-3 text-[10px] font-bold tracking-widest uppercase text-[#9CA3AF]">
                  EGUL3 Creative Studio®
                </div>
              </div>
              <p className="mt-4 text-xs font-bold text-[#6B7280]">
                {itemType === "notebook"
                  ? "А5 нэртэй дэвтрийн урьдчилсан харагдац"
                  : "Гараар урласан леттеринг жаазны урьдчилсан харагдац"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
