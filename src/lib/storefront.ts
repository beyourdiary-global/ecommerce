import { prisma } from "@/lib/prisma";
import { DEMO_STORE_ID } from "@/lib/constants";

export interface StorefrontProduct {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  compareAt: number | null;
  image: string;
  badge: string | null;
  featured: boolean;
}

function toStorefrontProduct(p: {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  imageUrls: string;
  featured: boolean;
  tags: string;
  variants: { price: number; compareAt: number | null }[];
}): StorefrontProduct {
  const images: string[] = JSON.parse(p.imageUrls || "[]");
  const tags: string[] = JSON.parse(p.tags || "[]");
  const variant = p.variants[0];
  const badge = tags.includes("new") ? "New"
    : tags.includes("sale") ? "Sale"
    : tags.includes("best-seller") ? "Best Seller"
    : null;
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    description: p.description,
    price: variant?.price ?? 0,
    compareAt: variant?.compareAt ?? null,
    image: images[0] ?? "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    badge,
    featured: p.featured,
  };
}

export async function getFeaturedProducts(storeId = DEMO_STORE_ID): Promise<StorefrontProduct[]> {
  const products = await prisma.product.findMany({
    where: { storeId, isActive: true, featured: true },
    include: { variants: { take: 1, orderBy: { price: "asc" } } },
    orderBy: { createdAt: "desc" },
    take: 8,
  });
  return products.map(toStorefrontProduct);
}

export async function getAllProducts(storeId = DEMO_STORE_ID): Promise<StorefrontProduct[]> {
  const products = await prisma.product.findMany({
    where: { storeId, isActive: true },
    include: { variants: { take: 1, orderBy: { price: "asc" } } },
    orderBy: { createdAt: "desc" },
  });
  return products.map(toStorefrontProduct);
}

export async function getProductBySlug(
  slug: string,
  storeId = DEMO_STORE_ID
): Promise<(StorefrontProduct & { variants: { id: string; title: string; price: number; compareAt: number | null; sku: string }[] }) | null> {
  const p = await prisma.product.findUnique({
    where: { storeId_slug: { storeId, slug } },
    include: { variants: { orderBy: { price: "asc" } } },
  });
  if (!p || !p.isActive) return null;
  const base = toStorefrontProduct({ ...p, variants: p.variants.slice(0, 1) });
  return {
    ...base,
    variants: p.variants.map((v) => ({
      id: v.id,
      title: v.title,
      price: v.price,
      compareAt: v.compareAt,
      sku: v.sku,
    })),
  };
}
