"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, PlayCircle, Search, ShoppingBag, User, X } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/shop", label: "Дэлгүүр" },
  { href: "/courses", label: "Сургалт & Бичлэг" },
  { href: "/shop?vibe=notebooks", label: "Дэвтэр" },
  { href: "/shop?vibe=stickers", label: "Стикер" },
  { href: "/shop?vibe=custom", label: "Захиалга" },
  { href: "/delivery", label: "Хүргэлт" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const mobileMenuOpen = menuOpenPath === pathname;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      {/* Pastel Announcement Strip */}
      <div className="bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] px-4 py-2 text-center text-[11px] font-bold text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-0.5">
          <span>☁️ 120,000₮-с дээш захиалгад ҮНЭГҮЙ ХҮРГЭЛТ!</span>
          <span className="hidden opacity-75 sm:inline">•</span>
          <span className="hidden sm:inline">✒️ Hand & iPad Lettering цахим сургалт 50,000₮</span>
          <span className="hidden opacity-75 md:inline">•</span>
          <a href={`tel:${catalog.shop.phone}`} className="hidden underline md:inline">
            📞 {catalog.shop.phone}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[#EFE7F6] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpenPath(mobileMenuOpen ? null : pathname)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#EFE7F6] bg-white text-[#1F2430] lg:hidden"
            aria-label="Цэс"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={catalog.shop.logo}
              alt="EGUL3 Creative Studio"
              className="h-11 w-11 rounded-2xl border-2 border-[#EFE7F6] bg-white object-contain p-0.5 sm:h-12 sm:w-12"
            />
            <div className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-[#1F2430] sm:text-xl">
                EGUL3<span className="text-[#EC4899]">®</span>
              </span>
              <span className="block text-[10px] font-bold tracking-wide text-[#8B5CF6]">
                Creative Studio ☁️
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1.5 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-extrabold transition ${
                    active
                      ? "bg-[#F3EEFF] text-[#8B5CF6]"
                      : "text-[#1F2430]/80 hover:bg-[#FFF0F7] hover:text-[#EC4899]"
                  }`}
                >
                  {item.href === "/courses" && <PlayCircle className="h-3.5 w-3.5 text-[#EC4899]" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-[#1F2430] transition hover:bg-[#F3EEFF]"
              aria-label="Хайх"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-2xl text-[#1F2430] transition hover:bg-[#FFF0F7] sm:flex"
              aria-label="Дуртай"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EC4899] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="hidden h-10 w-10 items-center justify-center rounded-2xl text-[#1F2430] transition hover:bg-[#FEF9E7] sm:flex"
              aria-label="Бүртгэл"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full bg-[#1F2430] px-3.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#8B5CF6] sm:px-4"
              aria-label="Сагс нээх"
            >
              <ShoppingBag className="h-4 w-4 text-[#FBCFE8]" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EC4899] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Search */}
        {searchOpen && (
          <div className="border-t border-[#EFE7F6] bg-white px-4 py-3.5">
            <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl items-center gap-2">
              <Search className="h-4 w-4 text-[#8B5CF6]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Дэвтэр, стикер, бийрэн үзэг, сургалт, жааз хайх..."
                className="flex-1 bg-transparent text-base sm:text-sm font-semibold text-[#1F2430] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#8B5CF6] px-4 py-1.5 text-xs font-bold text-white"
              >
                Хайх
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#6B7280]"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex bg-[#1F2430]/45 backdrop-blur-xs lg:hidden">
          <div className="flex h-[100dvh] w-[84vw] max-w-xs flex-col bg-[#FFFDF9] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFE7F6] bg-gradient-to-r from-[#F3EEFF] to-[#FFF0F7] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={catalog.shop.logo}
                  alt="EGUL3"
                  className="h-10 w-10 rounded-xl border border-white bg-white p-0.5"
                />
                <div>
                  <p className="font-display text-base font-bold text-[#1F2430]">EGUL3®</p>
                  <p className="text-[10px] font-bold text-[#8B5CF6]">Creative Studio</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpenPath(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1F2430]"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className="block rounded-2xl px-4 py-3 text-sm font-bold text-[#1F2430] hover:bg-[#F3EEFF]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-3 border-t border-[#EFE7F6]" />
              <Link
                href="/about"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#4B5563] hover:bg-[#FFF0F7]"
              >
                Студийн тухай
              </Link>
              <Link
                href="/orders"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#4B5563] hover:bg-[#FFF0F7]"
              >
                Миний захиалгууд
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#4B5563] hover:bg-[#FFF0F7]"
              >
                Дуртай ({wishlist.length})
              </Link>
              <Link
                href="/account"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#4B5563] hover:bg-[#FFF0F7]"
              >
                Бүртгэл
              </Link>
            </nav>

            <div className="border-t border-[#EFE7F6] bg-[#FEF9E7] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-xs font-semibold text-[#1F2430]">
              <p>📞 Утас: {catalog.shop.phone}</p>
              <p className="mt-0.5 text-[#6B7280]">120,000₮-с дээш үнэгүй хүргэлт 🌸</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpenPath(null)}
            className="flex-1"
            aria-label="Хаах"
          />
        </div>
      )}
    </>
  );
}
