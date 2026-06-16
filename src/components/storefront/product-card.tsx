import Link from "next/link";

interface Product {
  id: string;
  title: string;
  price: number;
  compareAt: number | null;
  image: string;
  badge: string | null;
}

export function ProductCard({ product }: { product: Product }) {
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : null;

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${
            product.badge === "Sale"
              ? "bg-red-500 text-white"
              : product.badge === "New"
              ? "bg-blue-600 text-white"
              : "bg-gray-900 text-white"
          }`}>
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 text-xs font-bold bg-red-500 text-white px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
      <h3 className="font-medium text-gray-900 text-sm leading-snug mb-1">{product.title}</h3>
      <div className="flex items-center gap-2">
        <span className="font-bold text-gray-900">RM {product.price}</span>
        {product.compareAt && (
          <span className="text-gray-400 line-through text-sm">RM {product.compareAt}</span>
        )}
      </div>
    </Link>
  );
}
