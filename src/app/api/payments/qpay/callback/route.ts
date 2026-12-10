import { NextResponse } from "next/server";
import { getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const order = searchParams.get("order") || "unknown";
  return NextResponse.json({ ok: true, receivedOrder: order, runtime: getQPayRuntimeStatus() });
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const order = searchParams.get("order") || "unknown";
  return NextResponse.json({ ok: true, receivedOrder: order, runtime: getQPayRuntimeStatus() });
}
