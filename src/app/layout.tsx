import type { Metadata, Viewport } from "next";
import { Comfortaa, Nunito } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-comfortaa",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#8B5CF6",
};

export const metadata: Metadata = {
  title: {
    default: "EGUL3 Creative Studio® | Урмын Үгтэй Дэвтэр, Стикер & Леттерингийн Сургалт",
    template: "%s | EGUL3 Creative Studio®",
  },
  description:
    "☁️ Өнгөлөг, урмын үгстэй хөөрхөн бүтээгдэхүүнүүд | Hand Lettering & iPad Lettering сургалтууд, дэвтэр, стикер, бийрэн үзэг ба захиалгын жааз 🌸",
  openGraph: {
    title: "EGUL3 Creative Studio®",
    description:
      "Өнгөлөг, урмын үгстэй хөөрхөн бүтээгдэхүүнүүд ба Леттерингийн цахим сургалтууд.",
    type: "website",
    locale: "mn_MN",
    siteName: "EGUL3 Creative Studio®",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${comfortaa.variable} ${nunito.variable}`}>
      <body className="dot-grid-paper min-h-[100dvh] flex flex-col text-[#1F2430] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
