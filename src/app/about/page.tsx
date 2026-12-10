import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, Phone, Youtube } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай | EGUL3 Creative Studio®",
  description:
    "EGUL3 Creative Studio® — өнгөлөг урмын үгтэй дэвтэр, стикер, захиалгын бүтээл болон леттерингийн сургалтын студи.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-[2.2rem] border-2 border-[#EFE7F6] bg-gradient-to-br from-[#F3EEFF] via-white to-[#FFF0F7] p-6 sm:p-10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img
            src={catalog.shop.logo}
            alt="EGUL3 Creative Studio"
            className="h-24 w-24 rounded-3xl border-2 border-[#EFE7F6] bg-white p-1.5 shadow-sm"
          />
          <div>
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#EC4899]">
              ☁️ Creative Stationery & Lettering Studio
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#1F2430] sm:text-4xl">
              EGUL3 Creative Studio®
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-semibold text-[#4B5563]">
              {catalog.shop.taglineMn}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${catalog.shop.phone}`}
            className="sticker-card rounded-2xl bg-white p-4"
          >
            <Phone className="h-5 w-5 text-[#EC4899]" />
            <p className="mt-2 text-xs font-bold text-[#9CA3AF]">Утас</p>
            <p className="font-display text-base font-bold text-[#1F2430]">{catalog.shop.phone}</p>
          </a>
          <a
            href={`mailto:${catalog.shop.email}`}
            className="sticker-card rounded-2xl bg-white p-4"
          >
            <Mail className="h-5 w-5 text-[#8B5CF6]" />
            <p className="mt-2 text-xs font-bold text-[#9CA3AF]">Имэйл</p>
            <p className="font-display text-base font-bold text-[#1F2430]">{catalog.shop.email}</p>
          </a>
          <a
            href={catalog.shop.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="sticker-card rounded-2xl bg-white p-4"
          >
            <p className="text-lg">🌸</p>
            <p className="mt-1 text-xs font-bold text-[#9CA3AF]">Instagram</p>
            <p className="font-display text-base font-bold text-[#1F2430]">@egul3</p>
          </a>
          <a
            href={catalog.shop.youtubeChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="sticker-card rounded-2xl bg-white p-4"
          >
            <Youtube className="h-5 w-5 text-[#EF4444]" />
            <p className="mt-2 text-xs font-bold text-[#9CA3AF]">YouTube</p>
            <p className="font-display text-base font-bold text-[#1F2430]">EGUL3 Studio</p>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-6 py-3 text-xs font-extrabold text-white"
          >
            Сургалт & Бичлэг үзэх <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#EFE7F6] bg-white px-6 py-3 text-xs font-extrabold text-[#1F2430]"
          >
            Дэлгүүр үзэх
          </Link>
        </div>
      </div>
    </div>
  );
}
