"use client";

import { useRef } from "react";

interface ProductFormProps {
  action: (formData: FormData) => Promise<void>;
  defaultValues?: {
    title?: string;
    description?: string;
    price?: number;
    compareAt?: number | null;
    imageUrl?: string;
    tags?: string;
    featured?: boolean;
    isActive?: boolean;
  };
  submitLabel?: string;
}

export function ProductForm({ action, defaultValues = {}, submitLabel = "Save Product" }: ProductFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={action} className="space-y-6 max-w-2xl">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Product Title <span className="text-red-500">*</span>
        </label>
        <input
          name="title"
          type="text"
          required
          defaultValue={defaultValues.title}
          placeholder="e.g. Classic Leather Wallet"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-400 mt-1">Slug will be auto-generated from the title</p>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
        <textarea
          name="description"
          rows={4}
          defaultValue={defaultValues.description ?? ""}
          placeholder="Describe the product…"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      {/* Price */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Price (RM) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">RM</span>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={defaultValues.price}
              placeholder="0.00"
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Compare-at Price (RM)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">RM</span>
            <input
              name="compareAt"
              type="number"
              step="0.01"
              min="0"
              defaultValue={defaultValues.compareAt ?? ""}
              placeholder="Optional"
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">Shows as crossed-out "was" price</p>
        </div>
      </div>

      {/* Image URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL</label>
        <input
          name="imageUrl"
          type="url"
          defaultValue={defaultValues.imageUrl}
          placeholder="https://images.unsplash.com/..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-400 mt-1">Paste any public image URL. Multiple images: coming soon.</p>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
        <input
          name="tags"
          type="text"
          defaultValue={defaultValues.tags}
          placeholder="new, sale, best-seller"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-400 mt-1">
          Comma-separated. Use <code className="bg-gray-100 px-1 rounded">new</code>, <code className="bg-gray-100 px-1 rounded">sale</code>, or <code className="bg-gray-100 px-1 rounded">best-seller</code> to show badges on storefront.
        </p>
      </div>

      {/* Toggles */}
      <div className="flex gap-8">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            name="featured"
            type="checkbox"
            defaultChecked={defaultValues.featured}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-700">Featured</span>
            <p className="text-xs text-gray-400">Show on homepage featured section</p>
          </div>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            name="isActive"
            type="checkbox"
            defaultChecked={defaultValues.isActive ?? true}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-700">Active</span>
            <p className="text-xs text-gray-400">Visible to customers on storefront</p>
          </div>
        </label>
      </div>

      <div className="flex gap-3 pt-2 border-t border-gray-100">
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm"
        >
          {submitLabel}
        </button>
        <a href="/admin/products" className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          Cancel
        </a>
      </div>
    </form>
  );
}
