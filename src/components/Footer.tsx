import React from "react";
import Link from "next/link";
import { Mail, Phone, Youtube } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#EFE7F6] bg-[#1F2430] text-[#F9FAFB] pb-20 lg:pb-0">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B]" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={catalog.shop.logo}
                alt="EGUL3 Creative Studio"
                className="h-14 w-14 rounded-2xl bg-white p-1 object-contain"
              />
              <div>
                <p className="font-display text-xl font-bold text-white">
                  EGUL3 Creative Studio®
                </p>
                <p className="text-xs font-semibold text-[#FBCFE8]">
                  Өнгөлөг урмын үгс & Леттеринг 🌸
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              {catalog.shop.taglineMn} — Гараар бичсэн уран бичлэг, нэртэй дэвтэр, эгдүүтэй стикер, бийрэн үзэг болон цахим сургалтуудын цахим студи.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={catalog.shop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#EC4899]/20 px-4 py-1.5 text-xs font-bold text-[#FBCFE8] hover:bg-[#EC4899] hover:text-white"
              >
                Instagram · @egul3
              </a>
              <a
                href={catalog.shop.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#3B82F6]/20 px-4 py-1.5 text-xs font-bold text-[#BFDBFE] hover:bg-[#3B82F6] hover:text-white"
              >
                Facebook · /EGUL3N
              </a>
              <a
                href={catalog.shop.youtubeChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EF4444]/20 px-4 py-1.5 text-xs font-bold text-[#FECACA] hover:bg-[#EF4444] hover:text-white"
              >
                <Youtube className="h-3.5 w-3.5" /> YouTube
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
              Цэс & Бүтээгдэхүүн
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-white/80 sm:text-sm">
              <li>
                <Link href="/shop" className="hover:text-[#FBCFE8]">
                  Бүх {catalog.products.length} бүтээгдэхүүн
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-[#FBCFE8]">
                  Сургалт & YouTube бичлэгүүд
                </Link>
              </li>
              <li>
                <Link href="/shop?vibe=notebooks" className="hover:text-[#FBCFE8]">
                  Урмын үгтэй дэвтрүүд
                </Link>
              </li>
              <li>
                <Link href="/shop?vibe=stickers" className="hover:text-[#FBCFE8]">
                  Эгдүүтэй стикерүүд
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#FBCFE8]">
                  Хүргэлт & QPay / eBarimt
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#FBCFE8]">
                  Захиалга шалгах
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
              Холбоо барих
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-white/85 sm:text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#F472B6]" />
                <a href={`tel:${catalog.shop.phone}`} className="font-bold hover:text-white">
                  {catalog.shop.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#A78BFA]" />
                <a href={`mailto:${catalog.shop.email}`} className="font-bold hover:text-white">
                  {catalog.shop.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-2xl bg-white/10 p-3.5 text-xs leading-relaxed text-[#FDE68A]">
              🚚 УБ хот дотор &quot;Буухиа Элч&quot; 48–72 цагт (8,000₮). 120,000₮-с дээш захиалгад ҮНЭГҮЙ хүргэлт!
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} EGUL3 Creative Studio® (egul3.com)</p>
          <p>☁️ Өнгөлөг урмын үгстэй бүтээлч студи</p>
        </div>
      </div>
    </footer>
  );
}
