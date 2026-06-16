import { getSiteConfig } from "@/lib/site-config";
import { prisma } from "@/lib/prisma";
import { DEMO_STORE_ID } from "@/lib/constants";
import { saveSiteConfigAction } from "./actions";
import { FeaturedToggle } from "./featured-toggle";
import Link from "next/link";

export default async function StorefrontEditorPage() {
  const [config, products] = await Promise.all([
    getSiteConfig(),
    prisma.product.findMany({
      where: { storeId: DEMO_STORE_ID, isActive: true },
      include: { variants: { take: 1 } },
      orderBy: { title: "asc" },
    }),
  ]);

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Storefront Editor</h1>
        <p className="text-sm text-gray-500 mt-1">
          Edit your landing page content. Changes go live instantly.{" "}
          <Link href="/" target="_blank" className="text-blue-600 hover:underline">
            Preview storefront →
          </Link>
        </p>
      </div>

      {/* ─── Hero Section ──────────────────────────────────────── */}
      <section className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
          <span className="text-lg">🦸</span> Hero Section
        </h2>
        <form action={saveSiteConfigAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Headline</label>
            <input
              name="heroTitle"
              defaultValue={config.heroTitle}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Subheadline</label>
            <textarea
              name="heroSubtitle"
              rows={2}
              defaultValue={config.heroSubtitle}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Primary Button Text</label>
              <input
                name="heroCtaText"
                defaultValue={config.heroCtaText}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Secondary Button Text</label>
              <input
                name="heroCtaSecondaryText"
                defaultValue={config.heroCtaSecondaryText}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Background Image URL</label>
            <input
              name="heroBgImage"
              type="url"
              defaultValue={config.heroBgImage}
              placeholder="https://images.unsplash.com/..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Promo banner */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="font-medium text-gray-800 mb-4 flex items-center gap-2"><span>📣</span> Promo Banner</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Banner Headline</label>
                <input
                  name="promoTitle"
                  defaultValue={config.promoTitle}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Banner Subtext</label>
                <textarea
                  name="promoSubtext"
                  rows={2}
                  defaultValue={config.promoSubtext}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm"
          >
            Save Changes
          </button>
        </form>
      </section>

      {/* ─── Featured Products ─────────────────────────────────── */}
      <section className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="text-lg">⭐</span> Featured Products
            <span className="text-xs text-gray-400 font-normal ml-1">
              ({products.filter((p) => p.featured).length} selected)
            </span>
          </h2>
          <Link href="/admin/products/new" className="text-xs text-blue-600 hover:underline">
            + Add product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            No active products yet.{" "}
            <Link href="/admin/products/new" className="text-blue-600 hover:underline">
              Add your first product
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {products.map((p) => {
              const images: string[] = JSON.parse(p.imageUrls || "[]");
              return (
                <div key={p.id} className="flex items-center gap-3 py-1">
                  {images[0] ? (
                    <img src={images[0]} alt={p.title} className="w-9 h-9 rounded-lg object-cover bg-gray-100 shrink-0" />
                  ) : (
                    <div className="w-9 h-9 rounded-lg bg-gray-100 shrink-0" />
                  )}
                  <FeaturedToggle productId={p.id} featured={p.featured} title={p.title} />
                </div>
              );
            })}
          </div>
        )}
        <p className="text-xs text-gray-400 mt-4">
          Checked products appear in the "Featured Products" section on the homepage.
        </p>
      </section>
    </div>
  );
}
