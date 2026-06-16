import { prisma } from "@/lib/prisma";
import { DEMO_TENANT_ID } from "@/lib/constants";

export interface SiteConfigData {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroCtaSecondaryText: string;
  heroBgImage: string;
  promoTitle: string;
  promoSubtext: string;
}

const DEFAULTS: SiteConfigData = {
  heroTitle: "Shop What Matters to You",
  heroSubtitle: "Discover premium products curated for modern living. Quality craftsmanship, sustainable materials, exceptional value.",
  heroCtaText: "Shop Now",
  heroCtaSecondaryText: "Our Story",
  heroBgImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&fit=crop",
  promoTitle: "Get 10% Off Your First Order",
  promoSubtext: "Sign up for our newsletter and be the first to hear about new arrivals and exclusive offers.",
};

export async function getSiteConfig(tenantId = DEMO_TENANT_ID): Promise<SiteConfigData> {
  const cfg = await prisma.siteConfig.findUnique({ where: { tenantId } });
  if (!cfg) return DEFAULTS;
  return {
    heroTitle: cfg.heroTitle,
    heroSubtitle: cfg.heroSubtitle,
    heroCtaText: cfg.heroCtaText,
    heroCtaSecondaryText: cfg.heroCtaSecondaryText,
    heroBgImage: cfg.heroBgImage || DEFAULTS.heroBgImage,
    promoTitle: cfg.promoTitle,
    promoSubtext: cfg.promoSubtext,
  };
}

export async function updateSiteConfig(
  data: Partial<SiteConfigData>,
  tenantId = DEMO_TENANT_ID
): Promise<void> {
  await prisma.siteConfig.upsert({
    where: { tenantId },
    create: { tenantId, ...DEFAULTS, ...data },
    update: data,
  });
}
