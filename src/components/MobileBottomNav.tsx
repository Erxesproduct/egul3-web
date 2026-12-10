"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlayCircle, ShoppingBag, Sparkles, User } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setCartDrawerOpen } = useStore();

  if (pathname.startsWith("/products/")) return null;

  const items = [
    { href: "/", label: "Нүүр", icon: Home },
    { href: "/shop", label: "Дэлгүүр", icon: Sparkles },
    { href: "/courses", label: "Сургалт", icon: PlayCircle },
    { href: "/account", label: "Бүртгэл", icon: User },
  ];

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#EFE7F6] bg-[#FFFDF9]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold ${
                active ? "text-[#EC4899]" : "text-[#1F2430]/70"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold text-[#1F2430]"
        >
          <div className="relative">
            <ShoppingBag className="h-4 w-4 text-[#8B5CF6]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EC4899] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Сагс</span>
        </button>
      </div>
    </nav>
  );
}
