import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CreditCard, Gift, MapPin, Phone, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  ORDER_STATUS_FLOW,
} from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлт & Төлбөр | EGUL3 Creative Studio®",
  description:
    "Буухиа Элч хүргэлт (8,000₮, 120,000₮+ үнэгүй), 48–72 цагийн хүргэлт, QPay ба eBarimt.",
};

export default function DeliveryPage() {
  const activeStatuses = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div>
      <section className="border-b-2 border-[#EFE7F6] bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1 text-xs font-extrabold">
            <Gift className="h-3.5 w-3.5" /> {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)}+ ҮНЭГҮЙ ХҮРГЭЛТ!
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Хүргэлт, Төлбөр & Захиалгын Төлөв 🚚
          </h1>
          <p className="mt-3 max-w-2xl whitespace-pre-line text-sm font-semibold text-white/95">
            {catalog.shop.deliveryPolicy}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Delivery Zones */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2430] sm:text-3xl">
            1. Хүргэлтийн сонголтууд
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="sticker-card flex flex-col justify-between rounded-3xl bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-extrabold text-[#7C3AED]">
                      <MapPin className="h-3 w-3" /> {zone.provider}
                    </span>
                    <span className="rounded-full bg-[#FEF9E7] px-3 py-1 text-xs font-extrabold text-[#B45309]">
                      {zone.baseFeeMnt === 0 ? "Үнэгүй" : formatMnt(zone.baseFeeMnt)}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#1F2430]">
                    {zone.nameMn}
                  </h3>
                  <p className="mt-1.5 text-xs font-extrabold text-[#EC4899]">
                    {zone.estimatedTimeMn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{zone.coverageMn}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Statuses */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2430] sm:text-3xl">
            2. Захиалгын 6 үе шат
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeStatuses.map((st) => (
              <div key={st.code} className="sticker-card rounded-2xl bg-white p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-xs font-extrabold text-white">
                  {st.stepIndex}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#1F2430]">
                  {st.labelMn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{st.descriptionMn}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment & eBarimt */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="sticker-card rounded-3xl bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1F2430]">
              <CreditCard className="h-5 w-5 text-[#8B5CF6]" /> QPay & Шилжүүлэг
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              {catalog.shop.paymentPolicy}
            </p>
          </div>
          <div className="sticker-card rounded-3xl bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1F2430]">
              <Receipt className="h-5 w-5 text-[#10B981]" /> НӨАТ-ын eBarimt
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              Хувь хүн (B2C) болон байгууллагын 7 оронтой РД (B2B)-аар eBarimt баримт авах бүтэц бүрэн дэмжигдсэн.
            </p>
          </div>
        </section>

        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#1F2430] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold">Асуух зүйл байна уу? 🌸</h2>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Утас: {catalog.shop.phone} · Имэйл: {catalog.shop.email} · IG: @egul3
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#EC4899] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <Phone className="h-4 w-4" /> {catalog.shop.phone}
            </a>
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#1F2430]"
            >
              <Truck className="h-4 w-4 text-[#8B5CF6]" /> Захиалга шалгах
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
