import { getAllProducts } from "@/lib/storefront";
import { ProductCard } from "@/components/storefront/product-card";
import Link from "next/link";

const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"];
const categories = ["All", "Accessories", "Electronics", "Lifestyle", "Bags"];

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-500">{products.length} products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="lg:w-56 shrink-0">
          <div className="sticky top-24">
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Category</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button className={`text-sm w-full text-left py-1 px-2 rounded-lg transition-colors ${cat === "All" ? "bg-gray-900 text-white font-medium" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Price Range</h3>
              <div className="space-y-2">
                {["Under RM 50", "RM 50 – RM 150", "RM 150 – RM 300", "Over RM 300"].map((r) => (
                  <label key={r} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                    {r}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
            <span className="text-sm text-gray-500">Showing {products.length} results</span>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              {sortOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🛍️</div>
              <p className="font-medium text-lg">No products yet</p>
              <p className="text-sm mt-2">Check back soon — new arrivals coming!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
