import Link from "next/link";
import { ProductCard } from "@/components/storefront/product-card";
import { NewsletterForm } from "@/components/storefront/newsletter-form";
import { getSiteConfig } from "@/lib/site-config";
import { getFeaturedProducts } from "@/lib/storefront";

const features = [
  { icon: "🚚", title: "Free Shipping", desc: "On orders over RM 150" },
  { icon: "↩️", title: "Easy Returns", desc: "30-day hassle-free returns" },
  { icon: "🔒", title: "Secure Payment", desc: "SSL encrypted checkout" },
  { icon: "💬", title: "24/7 Support", desc: "Chat with us anytime" },
];

const categories = [
  { name: "Accessories", image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&h=400&fit=crop", href: "/shop?category=accessories" },
  { name: "Electronics", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop", href: "/shop?category=electronics" },
  { name: "Lifestyle", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop", href: "/shop?category=lifestyle" },
];

export default async function HomePage() {
  const [config, featuredProducts] = await Promise.all([
    getSiteConfig(),
    getFeaturedProducts(),
  ]);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-gray-950 text-white overflow-hidden">
        {config.heroBgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url('${config.heroBgImage}')` }}
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-5 tracking-wide uppercase">
              New Collection 2025
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              {config.heroTitle}
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
              {config.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-500 transition-colors text-lg">
                {config.heroCtaText}
              </Link>
              <Link href="/about" className="px-8 py-4 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-lg">
                {config.heroCtaSecondaryText}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features strip ───────────────────────────────────────────────── */}
      <section className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {features.map((f) => (
              <div key={f.title} className="py-6 px-6 text-center">
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="font-semibold text-sm text-gray-900">{f.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Products ────────────────────────────────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Curated for you</p>
              <h2 className="text-4xl font-black text-gray-900">Featured Products</h2>
            </div>
            <Link href="/shop" className="text-sm font-medium text-gray-600 hover:text-gray-900 underline underline-offset-4">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* ─── Categories ───────────────────────────────────────────────────── */}
      <section className={`bg-gray-50 py-20 ${featuredProducts.length === 0 ? "mt-0" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Browse by category</p>
            <h2 className="text-4xl font-black text-gray-900">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link key={cat.name} href={cat.href} className="group relative rounded-2xl overflow-hidden aspect-4/3 block">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <span className="text-white text-xl font-bold">{cat.name}</span>
                  <div className="text-white/70 text-sm mt-1 group-hover:text-white transition-colors">Shop now →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Promo Banner ─────────────────────────────────────────────────── */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">{config.promoTitle}</h2>
          <p className="text-blue-100 text-lg mb-8">{config.promoSubtext}</p>
          <NewsletterForm />
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">What our customers say</p>
          <h2 className="text-4xl font-black text-gray-900">Loved by Thousands</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Sarah K.", review: "Absolutely love the quality! The leather wallet exceeded my expectations — worth every ringgit.", rating: 5 },
            { name: "Ahmad R.", review: "Fast delivery, beautiful packaging, and the product is exactly as described. Will definitely order again!", rating: 5 },
            { name: "Li Wei", review: "The minimalist watch is stunning. I get compliments every day. Customer service was also super helpful.", rating: 5 },
          ].map((t) => (
            <div key={t.name} className="bg-gray-50 rounded-2xl p-6">
              <div className="flex gap-0.5 mb-3">{Array.from({ length: t.rating }).map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">"{t.review}"</p>
              <span className="font-semibold text-sm text-gray-900">{t.name}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
