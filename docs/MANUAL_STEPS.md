# Manual Steps — EGUL3 Creative Studio® (`egul3.com`)

The `erxes (3.0)` workspace for **EGUL3 Creative Studio®** is currently `NOT SET`. Complete the following admin steps once the erxes 3.0 workspace and live merchant credentials are provisioned:

## 1. Provision erxes 3.0 Workspace & Domain
- Create/provision the **EGUL3 Creative Studio®** erxes 3.0 workspace.
- Configure `ERXES_API_URL` and `ERXES_APP_TOKEN` in Vercel Project Settings → Environment Variables.
- Connect custom domain `egul3.com`.

## 2. QPay v2 Payment Setup (`[1.2]`)
- **Admin path:** `Settings → Payments → QPay`
- Configure EGUL3's QPay v2 merchant credentials (verified `has_qpay: true` on `egul3.com`).
- Set Vercel environment variables (never commit secrets):
  - `QPAY_BASE_URL=https://merchant.qpay.mn/v2`
  - `QPAY_USERNAME`
  - `QPAY_PASSWORD`
  - `QPAY_INVOICE_CODE`
  - `QPAY_CALLBACK_URL=https://egul3.com/api/payments/qpay/callback`

## 3. eBarimt PosAPI 3.0 Setup (`[1.3]`)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- Set Vercel environment variables: `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_BRANCH_NO`, `EBARIMT_DISTRICT_CODE`.

## 4. Delivery Zones & Order Statuses (`[1.4]`)
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror EGUL3's official delivery rules:
  - **Улаанбаатар хот (`ub_buuhia`):** `"Буухиа Элч"` · `8,000₮` · 48–72 цагт (120,000₮-с дээш **ҮНЭГҮЙ**)
  - **Орон нутаг (`countryside_cargo`):** Унаанд тавьж өгөх · `8,000₮` · 72 цагт (120,000₮-с дээш **ҮНЭГҮЙ**)
  - **Цахим сургалт (`digital_course`):** `0₮` · Төлбөр баталгаажмагц цахим хандалт нээгдэнэ
- Mirror the 7 order statuses: `pending_payment` → `payment_verified` → `preparing` → `handed_to_buuhia` → `out_for_delivery` → `delivered` / `cancelled`.

## 5. Production Smoke Test (`[1.5]`)
- Run a live 100₮ checkout after live QPay/PosAPI credentials are set to verify real QR generation, callback settlement, and DDTD/lottery issuance.
