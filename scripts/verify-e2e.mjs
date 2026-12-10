import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3199;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

async function waitForServer(timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

async function run() {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  server.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer();
    console.log(`[e2e] Next.js production server ready at ${BASE_URL}`);

    // 1. Verify all storefront pages return 200 + YouTube embeds exist on /courses
    const sampleSlug = catalog.products[0].slug;
    const routes = [
      "/",
      "/shop",
      "/courses",
      "/delivery",
      "/about",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${sampleSlug}`,
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
      if (route === "/courses") {
        assert.ok(
          html.includes("youtube-nocookie.com/embed/3vEWahRq2XM"),
          "Expected embedded EGUL3 YouTube video on /courses"
        );
      }
    }
    console.log(`[e2e] Verified ${routes.length} storefront pages + embedded EGUL3 YouTube videos`);

    // 2. Verify QPay & eBarimt status endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");
    console.log("[e2e] Verified QPay & eBarimt API status endpoints");

    // 3. B2C order under 120,000 MNT -> pays 8,000 MNT Буухиа Элч delivery
    // Product 1008197 (sale 10,500) + Product 166797 (sale 50,000) = 60,500 + 8,000 = 68,500
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 1008197, quantity: 1, selectedOption: "Бичүүлэх үг: Санаагаа Бодит Болго" },
          { productId: 166797, quantity: 1 },
        ],
        deliveryZone: "ub_buuhia",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Б.Мишээл",
          phone: "88001122",
          email: "test@egul3.com",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "1-р хороо, 5-р байр 12 тоот",
        },
      }),
    });
    assert.equal(b2cRes.status, 201);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.order.subtotalMnt, 60500);
    assert.equal(b2cData.order.deliveryFeeMnt, 8000);
    assert.equal(b2cData.order.freeDeliveryApplied, false);
    assert.equal(b2cData.order.totalMnt, 68500);
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);

    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C order ${b2cData.order.orderNumber}: 60,500 + 8,000 Буухиа Элч = 68,500 MNT`
    );

    // 4. B2B order >= 120,000 MNT -> qualifies for FREE delivery (0 MNT) + 7-digit РД
    // Product 997116 (120,000) -> 0 MNT delivery -> 120,000 total
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 997116, quantity: 1 }],
        deliveryZone: "ub_buuhia",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Эгүл3 Студи ХХК",
        customer: {
          fullName: "Д.Солонго",
          phone: "99112233",
          email: "b2b@egul3.com",
          city: "Улаанбаатар",
          district: "Чингэлтэй дүүрэг",
          addressLine: "3-р хороо, 10-р байр",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.deliveryFeeMnt, 0);
    assert.equal(b2bData.order.freeDeliveryApplied, true);
    assert.equal(b2bData.order.totalMnt, 120000);
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B FREE delivery order ${b2bData.order.orderNumber}: 120,000 MNT (fee=0, РД=5123456)`
    );

    // 5. Reject invalid 5-digit B2B company register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 1008197, quantity: 1 }],
        deliveryZone: "ub_buuhia",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "88001122",
          email: "",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "Тест хаяг",
        },
      }),
    });
    assert.equal(invalidB2b.status, 400);
    console.log("[e2e] Verified invalid 5-digit B2B register rejected (HTTP 400)");
    console.log("[e2e] ALL CHECKS PASSED!");
  } catch (err) {
    if (stderrBuf) console.error("[e2e] Server stderr:\n", stderrBuf);
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
