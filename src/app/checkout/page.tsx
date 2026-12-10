"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, Receipt, Truck } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById, getVibeTheme } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  calculateDeliveryFee,
  getDeliveryZone,
} from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

function CheckoutForm({ initialCustomer }: { initialCustomer: CustomerProfile }) {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, saveOrder, saveAccount, account, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerProfile>(initialCustomer);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_buuhia");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const zone = getDeliveryZone(deliveryZone);
  const { feeMnt, freeDeliveryApplied } = calculateDeliveryFee(deliveryZone, cartSubtotal);
  const totalMnt = cartSubtotal + feeMnt;

  const handleZoneChange = (code: DeliveryZoneCode) => {
    setDeliveryZone(code);
    const nextZone = getDeliveryZone(code);
    setCustomer((prev) => ({
      ...prev,
      city: code === "countryside_cargo" ? "Орон нутаг" : "Улаанбаатар",
      district: nextZone.districts[0],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || "Захиалга баталгаажуулахад алдаа гарлаа.");
      }

      saveOrder(data.order);
      saveAccount({ signedIn: account.signedIn || true, profile: customer });
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай бүртгэгдлээ! 🌸`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-10 text-center">
        <p className="text-4xl">☁️</p>
        <h2 className="mt-3 font-display text-lg font-bold text-[#1F2430]">
          Захиалах бүтээгдэхүүн алга байна
        </h2>
        <Link
          href="/shop"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-xs font-extrabold text-white"
        >
          Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        {/* 1. Delivery Zone */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#1F2430]">
            <Truck className="h-5 w-5 text-[#8B5CF6]" /> 1. Хүргэлт сонгох
          </h2>
          <div className="mt-4 space-y-2.5">
            {DELIVERY_ZONES.map((z) => {
              const active = deliveryZone === z.code;
              const calc = calculateDeliveryFee(z.code, cartSubtotal);
              return (
                <button
                  key={z.code}
                  type="button"
                  onClick={() => handleZoneChange(z.code)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition ${
                    active
                      ? "border-[#8B5CF6] bg-[#F3EEFF]/60"
                      : "border-[#EFE7F6] bg-white hover:border-[#FBCFE8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#1F2430]">{z.nameMn}</span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                        calc.feeMnt === 0
                          ? "bg-[#ECFDF5] text-[#047857]"
                          : "bg-[#FEF9E7] text-[#B45309]"
                      }`}
                    >
                      {calc.feeMnt === 0 ? "ҮНЭГҮЙ" : formatMnt(calc.feeMnt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#8B5CF6]">{z.estimatedTimeMn}</p>
                  <p className="mt-0.5 text-xs text-[#6B7280]">{z.coverageMn}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Customer Info */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-[#1F2430]">
            2. Хүлээн авагчийн мэдээлэл
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-extrabold text-[#1F2430]">Овог нэр *</span>
              <input
                type="text"
                required
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Жишээ: Б.Мишээл"
                className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold text-[#1F2430]">Утасны дугаар *</span>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="88001122"
                className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-extrabold text-[#1F2430]">Имэйл (цахим сургалтад чухал)</span>
              <input
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="name@example.com"
                className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold text-[#1F2430]">Дүүрэг / Аймаг *</span>
              <select
                value={customer.district}
                onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              >
                {zone.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-extrabold text-[#1F2430]">Дэлгэрэнгүй хаяг / Цахим хандалт *</span>
            <textarea
              required
              rows={3}
              value={customer.addressLine}
              onChange={(e) => setCustomer({ ...customer, addressLine: e.target.value })}
              placeholder="Хороо, хотхон, байр, орц, тоот (цахим сургалт бол Фэйсбүүк/ИГ нэрээ бичиж болно)..."
              className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
            />
          </label>
        </section>

        {/* 3. Payment */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#1F2430]">
            <CreditCard className="h-5 w-5 text-[#EC4899]" /> 3. Төлбөрийн хэлбэр
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMethod("qpay")}
              className={`rounded-2xl border-2 p-4 text-left ${
                paymentMethod === "qpay" ? "border-[#EC4899] bg-[#FFF0F7]" : "border-[#EFE7F6]"
              }`}
            >
              <p className="font-display text-sm font-bold text-[#1F2430]">QPay QR & Банкны апп</p>
              <p className="mt-1 text-xs text-[#6B7280]">Бүх банкны апп шууд холбогдоно.</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("bank_transfer")}
              className={`rounded-2xl border-2 p-4 text-left ${
                paymentMethod === "bank_transfer"
                  ? "border-[#8B5CF6] bg-[#F3EEFF]"
                  : "border-[#EFE7F6]"
              }`}
            >
              <p className="font-display text-sm font-bold text-[#1F2430]">Дансаар шилжүүлэх</p>
              <p className="mt-1 text-xs text-[#6B7280]">Захиалгын дугаараар шилжүүлж баталгаажуулна.</p>
            </button>
          </div>
        </section>

        {/* 4. eBarimt */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#1F2430]">
            <Receipt className="h-5 w-5 text-[#10B981]" /> 4. НӨАТ-ын eBarimt
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setEbarimtType("individual")}
              className={`rounded-2xl border-2 px-4 py-3 text-xs font-extrabold ${
                ebarimtType === "individual"
                  ? "border-[#10B981] bg-[#ECFDF5] text-[#047857]"
                  : "border-[#EFE7F6] text-[#1F2430]"
              }`}
            >
              👤 Хувь хүн (B2C)
            </button>
            <button
              type="button"
              onClick={() => setEbarimtType("organization")}
              className={`rounded-2xl border-2 px-4 py-3 text-xs font-extrabold ${
                ebarimtType === "organization"
                  ? "border-[#10B981] bg-[#ECFDF5] text-[#047857]"
                  : "border-[#EFE7F6] text-[#1F2430]"
              }`}
            >
              🏢 Байгууллага (B2B)
            </button>
          </div>

          {ebarimtType === "organization" && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-extrabold text-[#1F2430]">Байгууллагын РД (7 орон) *</span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRegister}
                  onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                  placeholder="5123456"
                  className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
                />
              </label>
              <label className="block">
                <span className="text-xs font-extrabold text-[#1F2430]">Байгууллагын нэр</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Байгууллагын нэр"
                  className="mt-1 w-full rounded-2xl border-2 border-[#EFE7F6] bg-[#FFFDF9] px-3.5 py-2.5 text-base sm:text-sm font-semibold"
                />
              </label>
            </div>
          )}
        </section>
      </div>

      {/* Right Summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 rounded-3xl border-2 border-[#EFE7F6] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#1F2430]">
            Таны захиалга ({items.length})
          </h2>

          <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {items.map(({ product, quantity, selectedOption }) => {
              const vibe = getVibeTheme(product.vibeKey);
              const lineTotal = getEffectivePrice(product) * quantity;
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex items-center gap-3 rounded-2xl bg-[#FFFDF9] border border-[#EFE7F6] p-2.5"
                >
                  <div
                    style={{ backgroundColor: vibe.softBgHex }}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-xl"
                  >
                    {product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">{vibe.emoji}</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-[#1F2430]">{product.name}</p>
                    <p className="truncate text-[11px] font-semibold text-[#6B7280]">
                      Тоо: {quantity} {selectedOption ? `· ${selectedOption}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-xs font-bold text-[#1F2430]">
                    {formatMnt(lineTotal)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-[#EFE7F6] pt-4 text-sm">
            <div className="flex justify-between font-semibold text-[#4B5563]">
              <span>Барааны дүн</span>
              <span>{formatMnt(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between font-semibold text-[#4B5563]">
              <span>Хүргэлт ({zone.provider})</span>
              <span className={freeDeliveryApplied ? "font-extrabold text-[#10B981]" : ""}>
                {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(feeMnt)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#EFE7F6] pt-3 font-display text-xl font-bold text-[#1F2430]">
              <span>Нийт төлөх</span>
              <span>{formatMnt(totalMnt)}</span>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] py-4 text-xs font-extrabold text-white shadow-md disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting
              ? "Захиалга үүсгэж байна..."
              : `Захиалга баталгаажуулах · ${formatMnt(totalMnt)}`}
          </button>
        </div>
      </aside>
    </form>
  );
}

export default function CheckoutPage() {
  const { account, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <span className="inline-block rounded-full bg-[#FFF0F7] px-3.5 py-1 text-xs font-extrabold text-[#EC4899]">
          ✨ Шуурхай захиалга
        </span>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#1F2430] sm:text-4xl">
          Захиалга баталгаажуулах
        </h1>
      </div>

      {hydrated ? (
        <CheckoutForm
          key={`${account.profile.phone}-${account.profile.fullName}`}
          initialCustomer={account.profile}
        />
      ) : (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">
          Захиалгын хуудсыг ачаалж байна...
        </div>
      )}
    </div>
  );
}
