"use client";

import { useTransition } from "react";
import { toggleFeaturedAction } from "./actions";

interface Props {
  productId: string;
  featured: boolean;
  title: string;
}

export function FeaturedToggle({ productId, featured, title }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-gray-50 transition-colors">
      <input
        type="checkbox"
        checked={featured}
        disabled={isPending}
        onChange={(e) => {
          startTransition(() => toggleFeaturedAction(productId, e.target.checked));
        }}
        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <span className={`text-sm ${featured ? "font-medium text-gray-900" : "text-gray-600"}`}>
        {title}
      </span>
      {featured && <span className="ml-auto text-xs text-yellow-600 font-medium">⭐ Featured</span>}
      {isPending && <span className="ml-auto text-xs text-gray-400">Saving…</span>}
    </label>
  );
}
