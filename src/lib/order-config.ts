import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 120000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  provider: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Verified from egul3.com (Zochil shop #2082):
 * - UB delivery via "Буухиа Элч" in 48–72 hours (8,000 MNT)
 * - Countryside cargo drop-off in 72 hours (8,000 MNT)
 * - FREE delivery for orders >= 120,000 MNT (delivery_price_limit)
 * - Digital online courses require no physical shipping (0 MNT)
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_buuhia",
    nameMn: "Улаанбаатар хот (Буухиа Элч)",
    provider: "Буухиа Элч",
    baseFeeMnt: 8000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 48–72 цагт",
    coverageMn:
      'УБ хот доторх хүргэлт "Буухиа Элч" хүргэлтийн компаниар хүргэгдэнэ. 120,000₮-с дээш захиалгад ҮНЭГҮЙ!',
    districts: [
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутаг руу унаанд тавих",
    provider: "Орон нутгийн унаа / шуудан",
    baseFeeMnt: 8000,
    estimatedTimeMn: "Захиалгыг бэлдээд 72 цагийн дотор унаанд тавьж өгнө",
    coverageMn:
      "Орон нутаг руу 72 цагийн дотор унаанд хүлээлгэн өгнө. 120,000₮-с дээш захиалгад ҮНЭГҮЙ!",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Бусад аймаг",
    ],
  },
  {
    code: "digital_course",
    nameMn: "Цахим сургалт (Хүргэлт шаардлагагүй)",
    provider: "EGUL3 Online Studio",
    baseFeeMnt: 0,
    estimatedTimeMn: "Төлбөр баталгаажмагц цахим хандалт нээгдэнэ",
    coverageMn:
      "Зөвхөн Hand Lettering эсвэл iPad Lettering цахим сургалт захиалж байгаа үед сонгоно.",
    districts: ["Цахим хандалт (Улаанбаатар / Орон нутаг / Гадаад)"],
  },
];

export function calculateDeliveryFee(zoneCode: DeliveryZoneCode, subtotalMnt: number): {
  feeMnt: number;
  freeDeliveryApplied: boolean;
} {
  const zone = getDeliveryZone(zoneCode);
  if (zone.code === "digital_course") {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  if (subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  return { feeMnt: zone.baseFeeMnt, freeDeliveryApplied: false };
}

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "100% урьдчилсан төлбөр (QPay / шилжүүлэг) баталгаажихыг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Бэлтгэж & бичиж буй",
    descriptionMn: "Таны дэвтэр, стикер эсвэл захиалгын леттерингийг хөөрхөн савлаж байна.",
  },
  {
    code: "handed_to_buuhia",
    stepIndex: 4,
    labelMn: "Буухиа Элч-д өгсөн",
    descriptionMn: "Буухиа Элч хүргэлтийн компани эсвэл унаанд хүлээлгэн өглөө.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлтэд гарсан",
    descriptionMn: "48–72 цагийн дотор таны гарт хүрнэ.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга амжилттай хүргэгдлээ. Урам зориг дүүрэн байгаарай! 🌸",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `EG3-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
