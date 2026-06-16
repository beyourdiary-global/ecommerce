"use client";

import Link from "next/link";

export function CartIcon() {
  const itemCount = 0; // wire to cart state later

  return (
    <Link href="/cart" aria-label="Cart" className="relative text-gray-500 hover:text-gray-900 transition-colors">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
