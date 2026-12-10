"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, Package, Save, User } from "lucide-react";
import { DELIVERY_ZONES } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { CustomerProfile } from "@/lib/types";

function AccountForm({
  initialProfile,
  onSave,
}: {
  initialProfile: CustomerProfile;
  onSave: (profile: CustomerProfile) => void;
}) {
  const [profile, setProfile] = useState<CustomerProfile>(initialProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-extrabold text-[#1F2430]">Овог нэр *</span>
          <input
            type="text"
            required
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            placeholder="Жишээ: Б.Мишээл"
            className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#1F2430]">Утасны дугаар *</span>
          <input
            type="tel"
            required
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            placeholder="88001122"
            className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-extrabold text-[#1F2430]">Имэйл хаяг</span>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            placeholder="name@example.com"
            className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#1F2430]">Дүүрэг / Аймаг</span>
          <select
            value={profile.district}
            onChange={(e) => setProfile({ ...profile, district: e.target.value })}
            className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          >
            {DELIVERY_ZONES.flatMap((z) => z.districts).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-extrabold text-[#1F2430]">Хүргэлтийн хаяг</span>
        <textarea
          rows={3}
          value={profile.addressLine}
          onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
          placeholder="Хороо, байр, орц, тоот..."
          className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-6 py-3 text-xs font-extrabold text-white"
      >
        <Save className="h-4 w-4" /> Мэдээлэл хадгалах
      </button>
    </form>
  );
}

export default function AccountPage() {
  const { account, orders, wishlist, saveAccount, signOutAccount, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#F3EEFF] to-[#FFF0F7] border-2 border-[#EFE7F6] p-6 sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#8B5CF6]">
            <User className="h-3.5 w-3.5" /> Хэрэглэгчийн булан
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
            {account.profile.fullName ? `Сайн уу, ${account.profile.fullName} 🌸` : "Миний бүртгэл"}
          </h1>
        </div>
        {account.signedIn && (
          <button
            type="button"
            onClick={signOutAccount}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1F2430]"
          >
            <LogOut className="h-4 w-4" /> Гарах
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-6 lg:col-span-8">
          <h2 className="font-display text-lg font-bold text-[#1F2430]">
            Хүргэлтийн хаяг & Холбоо барих
          </h2>
          <div className="mt-5">
            {hydrated ? (
              <AccountForm
                key={`${account.signedIn}-${account.profile.phone}-${account.profile.fullName}`}
                initialProfile={account.profile}
                onSave={(profile) => saveAccount({ signedIn: true, profile })}
              />
            ) : (
              <p className="text-sm font-semibold text-[#6B7280]">Ачаалж байна...</p>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Link href="/orders" className="sticker-card block rounded-3xl bg-white p-5">
            <Package className="h-5 w-5 text-[#8B5CF6]" />
            <p className="mt-2 font-display text-2xl font-bold text-[#1F2430]">{orders.length}</p>
            <p className="text-xs font-extrabold text-[#4B5563]">Нийт захиалга →</p>
          </Link>

          <Link href="/wishlist" className="sticker-card block rounded-3xl bg-white p-5">
            <p className="text-xl">🌸</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#1F2430]">{wishlist.length}</p>
            <p className="text-xs font-extrabold text-[#4B5563]">Дуртай жагсаалт →</p>
          </Link>
        </aside>
      </div>
    </div>
  );
}
