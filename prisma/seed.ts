import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding demo data…");

  // ─── Tenant ──────────────────────────────────────────────────
  const tenant = await prisma.tenant.upsert({
    where: { id: "demo-tenant" },
    create: { id: "demo-tenant", name: "LUXE Store", slug: "luxe" },
    update: { name: "LUXE Store" },
  });

  // ─── Store ───────────────────────────────────────────────────
  const store = await prisma.store.upsert({
    where: { id: "demo-store" },
    create: { id: "demo-store", tenantId: tenant.id, name: "LUXE Online Store", currency: "MYR" },
    update: { name: "LUXE Online Store" },
  });

  // ─── Site Config ─────────────────────────────────────────────
  await prisma.siteConfig.upsert({
    where: { tenantId: tenant.id },
    create: {
      tenantId: tenant.id,
      heroTitle: "Shop What Matters to You",
      heroSubtitle: "Discover premium products curated for modern living. Quality craftsmanship, sustainable materials, exceptional value.",
      heroCtaText: "Shop Now",
      heroCtaSecondaryText: "Our Story",
      heroBgImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&fit=crop",
      promoTitle: "Get 10% Off Your First Order",
      promoSubtext: "Sign up for our newsletter and be the first to hear about new arrivals and exclusive offers.",
    },
    update: {},
  });

  // ─── Products ────────────────────────────────────────────────
  const products = [
    {
      title: "Classic Leather Wallet",
      description: "Slim, durable full-grain leather wallet with 6 card slots and a cash compartment. Fits perfectly in any pocket.",
      price: 89,
      compareAt: 120,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop",
      tags: ["best-seller", "accessories"],
      featured: true,
    },
    {
      title: "Premium Canvas Tote",
      description: "Heavy-duty 12oz canvas tote with reinforced handles. Perfect for groceries, beach trips, or everyday carry.",
      price: 65,
      compareAt: null,
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=600&fit=crop",
      tags: ["new", "bags"],
      featured: true,
    },
    {
      title: "Minimalist Watch",
      description: "Japanese quartz movement, sapphire crystal glass, genuine leather strap. Water-resistant to 50m.",
      price: 249,
      compareAt: 320,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
      tags: ["sale", "accessories"],
      featured: true,
    },
    {
      title: "Wireless Earbuds Pro",
      description: "Active noise cancellation, 30-hour battery life, IPX5 water resistance, and studio-quality sound.",
      price: 179,
      compareAt: null,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
      tags: ["electronics"],
      featured: true,
    },
    {
      title: "Leather Card Holder",
      description: "Ultra-slim card holder crafted from Italian nappa leather. Holds up to 8 cards.",
      price: 49,
      compareAt: null,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
      tags: ["new", "accessories"],
      featured: false,
    },
    {
      title: "Bamboo Sunglasses",
      description: "Eco-friendly bamboo frames with UV400 polarized lenses. Lightweight and stylish.",
      price: 95,
      compareAt: 130,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
      tags: ["sale", "accessories"],
      featured: false,
    },
    {
      title: "Travel Backpack 30L",
      description: "Laptop compartment fits up to 16\", TSA-approved, ergonomic shoulder straps, rain cover included.",
      price: 320,
      compareAt: null,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a45?w=600&h=600&fit=crop",
      tags: ["bags", "lifestyle"],
      featured: false,
    },
    {
      title: "Silk Scarf",
      description: "100% mulberry silk, hand-rolled edges, versatile 90cm × 90cm format. Machine washable.",
      price: 78,
      compareAt: null,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=600&fit=crop",
      tags: ["new", "lifestyle"],
      featured: false,
    },
  ];

  for (const p of products) {
    const slug = p.title.toLowerCase().replace(/[^\w\s]/g, "").replace(/\s+/g, "-");
    const sku = `SKU-${slug.toUpperCase().slice(0, 8)}-${Date.now()}`;

    await prisma.product.upsert({
      where: { storeId_slug: { storeId: store.id, slug } },
      create: {
        storeId: store.id,
        title: p.title,
        description: p.description,
        slug,
        imageUrls: JSON.stringify([p.image]),
        tags: JSON.stringify(p.tags),
        featured: p.featured,
        isActive: true,
        variants: {
          create: {
            sku,
            title: "Default",
            price: p.price,
            compareAt: p.compareAt ?? undefined,
          },
        },
      },
      update: {
        title: p.title,
        description: p.description,
        imageUrls: JSON.stringify([p.image]),
        tags: JSON.stringify(p.tags),
        featured: p.featured,
      },
    });
  }

  console.log(`✅ Seeded ${products.length} products`);
  console.log("✅ Created demo tenant, store, and site config");
  console.log("\n🚀 Open http://localhost:3010 to see your storefront");
  console.log("🎛️  Open http://localhost:3010/admin to manage your store");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
