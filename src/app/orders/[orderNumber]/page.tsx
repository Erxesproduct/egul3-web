"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Printer, QrCode, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { ORDER_STATUS_FLOW, getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { StoredOrder } from "@/lib/types";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getOrderByNumber, hydrated } = useStore();
  const localOrder = getOrderByNumber(orderNumber);

  const [fetchedOrder, setFetchedOrder] = useState<StoredOrder | null>(null);
  const [fetchDone, setFetchDone] = useState(false);

  useEffect(() => {
    if (!hydrated || localOrder || !orderNumber) return;
    let active = true;
    fetch(`/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; order?: StoredOrder } | null) => {
        if (active && data?.ok && data.order) {
          setFetchedOrder(data.order);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setFetchDone(true);
      });
    return () => {
      active = false;
    };
  }, [hydrated, localOrder, orderNumber]);

  const order = localOrder ?? fetchedOrder;

  if (!hydrated || (!order && !fetchDone)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm font-bold text-[#6B7280]">
        Захиалгын баримтыг ачаалж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-10 text-center">
          <h1 className="font-display text-xl font-bold text-[#1F2430]">
            {orderNumber} дугаартай захиалга олдсонгүй
          </h1>
          <Link
            href="/orders"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-xs font-extrabold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Захиалгууд руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const currentMeta = getOrderStatusMeta(order.status);
  const timeline = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B5CF6] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Бүх захиалгууд
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#EFE7F6] bg-white px-4 py-2 text-xs font-extrabold text-[#1F2430]"
        >
          <Printer className="h-4 w-4" /> Баримт хэвлэх
        </button>
      </div>

      {/* Confirmation Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#1F2430]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> {currentMeta.labelMn}
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold sm:text-4xl">
              Захиалга {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs font-semibold text-white/90">
              {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.deliveryZoneTitle} (
              {order.estimatedDelivery})
            </p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2.5 text-right backdrop-blur-xs">
            <p className="text-[10px] font-extrabold uppercase">Нийт дүн</p>
            <p className="font-display text-2xl font-bold">{formatMnt(order.totalMnt)}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <section className="mt-6 rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8B5CF6]">
          <Truck className="h-4 w-4" /> Захиалгын явц
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {timeline.map((step) => {
            const reached = currentMeta.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`rounded-2xl border-2 p-3 ${
                  reached
                    ? "border-[#C4B5FD] bg-[#F3EEFF]"
                    : "border-[#F3F4F6] bg-[#F9FAFB] opacity-65"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                    reached ? "bg-[#8B5CF6] text-white" : "bg-white text-[#9CA3AF]"
                  }`}
                >
                  {step.stepIndex}
                </span>
                <p className="mt-2 text-xs font-extrabold text-[#1F2430]">{step.labelMn}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* QPay */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#1F2430]">
            <QrCode className="h-5 w-5 text-[#8B5CF6]" /> Төлбөрийн мэдээлэл
          </h2>
          {order.qpayInvoice ? (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-[#F3EEFF] p-4">
                <p className="text-[11px] font-extrabold uppercase text-[#7C3AED]">
                  QPay Invoice ·{" "}
                  {order.qpayInvoice.mode === "live" ? "Live" : "Architecture Preview"}
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#1F2430]">
                  ID: {order.qpayInvoice.invoiceId}
                </p>
                {order.qpayInvoice.qrImageUrl ? (
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR"
                    className="mx-auto mt-3 h-40 w-40 rounded-xl"
                  />
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-[#8B5CF6] bg-white p-3 text-xs text-[#4B5563]">
                    QR Payload: <span className="break-all font-mono">{order.qpayInvoice.qrText}</span>
                    <p className="mt-1 text-[11px] text-[#6B7280]">
                      (erxes 3.0 дээр QPay эрх холбогдмогц жинхэнэ QR зураг гарна.)
                    </p>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((dl) => (
                  <a
                    key={dl.name}
                    href={dl.link}
                    className="rounded-xl border border-[#EFE7F6] bg-[#FFFDF9] px-3 py-2 text-center text-xs font-extrabold text-[#1F2430] hover:border-[#EC4899]"
                  >
                    {dl.description}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl bg-[#FEF9E7] p-4 text-xs text-[#374151]">
              <p className="font-extrabold text-[#1F2430]">Дансны шилжүүлэг</p>
              <p className="mt-1">
                Гүйлгээний утга дээр <strong>{order.orderNumber}</strong> дугаарыг бичиж төлнө үү.
                Утас: {catalog.shop.phone}.
              </p>
            </div>
          )}
        </section>

        {/* eBarimt */}
        <section className="rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#1F2430]">
            <Receipt className="h-5 w-5 text-[#10B981]" /> eBarimt баримт
          </h2>
          <div className="mt-4 space-y-2 rounded-2xl bg-[#ECFDF5] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[#4B5563]">Төрөл</span>
              <span className="font-extrabold text-[#1F2430]">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </span>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="text-[#4B5563]">Байгууллагын РД</span>
                <span className="font-extrabold text-[#1F2430]">
                  {order.ebarimt.companyRegister}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#4B5563]">ДДТД</span>
              <span className="font-mono font-extrabold text-[#1F2430]">{order.ebarimt.ddtd}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4B5563]">НӨАТ (10%)</span>
              <span className="font-extrabold text-[#1F2430]">
                {formatMnt(order.ebarimt.vatAmountMnt)}
              </span>
            </div>
            <div className="rounded-xl bg-white p-2.5 text-[11px] font-bold text-[#047857]">
              Төлөв:{" "}
              {order.ebarimt.status === "issued"
                ? "Баримт бүртгэгдсэн"
                : "PosAPI тохиргоо хүлээгдэж байна (Architecture Preview)"}
            </div>
          </div>

          <div className="mt-4 space-y-1 rounded-2xl bg-[#FFFDF9] border border-[#EFE7F6] p-4 text-xs">
            <p className="font-extrabold uppercase text-[#EC4899]">Хүлээн авагч</p>
            <p className="font-extrabold text-[#1F2430]">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p className="text-[#4B5563]">
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
          </div>
        </section>
      </div>

      {/* Items */}
      <section className="mt-6 rounded-3xl border-2 border-[#EFE7F6] bg-white p-5 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#1F2430]">Захиалсан бараанууд</h2>
        <div className="mt-4 divide-y divide-[#EFE7F6]">
          {order.items.map((item) => (
            <div
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-extrabold text-[#1F2430]">{item.name}</p>
                <p className="text-xs font-semibold text-[#6B7280]">
                  {formatMnt(item.unitPrice)} × {item.quantity}
                  {item.selectedOption ? ` (${item.selectedOption})` : ""}
                </p>
              </div>
              <span className="shrink-0 font-display font-bold text-[#1F2430]">
                {formatMnt(item.lineTotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 border-t border-[#EFE7F6] pt-4 text-sm">
          <div className="flex justify-between font-semibold text-[#4B5563]">
            <span>Барааны дүн</span>
            <span>{formatMnt(order.subtotalMnt)}</span>
          </div>
          <div className="flex justify-between font-semibold text-[#4B5563]">
            <span>Хүргэлт ({order.deliveryProvider})</span>
            <span>{order.freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(order.deliveryFeeMnt)}</span>
          </div>
          <div className="flex justify-between pt-2 font-display text-lg font-bold text-[#1F2430]">
            <span>Нийт дүн</span>
            <span>{formatMnt(order.totalMnt)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
