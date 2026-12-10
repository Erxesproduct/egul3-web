import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Дэлгүүр | EGUL3 Creative Studio®",
  description:
    "EGUL3 Creative Studio-ийн бүх 90 бүтээгдэхүүн: дэвтэр, стикер, бийрэн үзэг, сургалт, захиалгын жааз, ил захидал.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-bold text-[#6B7280]">
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
