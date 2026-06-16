"use client";

import { deleteProductAction } from "@/app/(admin)/admin/products/actions";

export function DeleteProductButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deleteProductAction.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"?`)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-red-500 hover:underline text-xs font-medium">
        Delete
      </button>
    </form>
  );
}
