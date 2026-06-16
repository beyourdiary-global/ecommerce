import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug } from "@/lib/storefront";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <Link href="/shop" className="text-sm text-gray-400 hover:text-gray-600">← Back to shop</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {product.badge && (
            <span className={`inline-block self-start text-xs font-bold px-3 py-1 rounded-full mb-4 ${
              product.badge === "Sale" ? "bg-red-50 text-red-600" :
              product.badge === "New" ? "bg-blue-50 text-blue-600" :
              "bg-gray-100 text-gray-700"
            }`}>
              {product.badge}
            </span>
          )}

          <h1 className="text-3xl font-black text-gray-900 mb-3">{product.title}</h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">RM {product.price.toFixed(2)}</span>
            {product.compareAt && (
              <>
                <span className="text-xl text-gray-400 line-through">RM {product.compareAt.toFixed(2)}</span>
                <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">-{discount}%</span>
              </>
            )}
          </div>

          {product.description && (
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          )}

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Option</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>{v.title} — RM {v.price.toFixed(2)}</option>
                ))}
              </select>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:bg-gray-50 font-medium">−</button>
              <span className="w-10 text-center font-medium">1</span>
              <button className="w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:bg-gray-50 font-medium">+</button>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-3">
            <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors">
              Add to Cart
            </button>
            <button className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-700 transition-colors">
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
            {[["🚚", "Free shipping", "over RM 150"], ["↩️", "Free returns", "30 days"], ["🔒", "Secure", "SSL checkout"]].map(([icon, title, sub]) => (
              <div key={title}>
                <div className="text-xl mb-1">{icon}</div>
                <div className="text-xs font-semibold text-gray-700">{title}</div>
                <div className="text-xs text-gray-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
