"use server";

import { revalidatePath } from "next/cache";
import { updateSiteConfig } from "@/lib/site-config";
import { prisma } from "@/lib/prisma";
import { DEMO_STORE_ID } from "@/lib/constants";

export async function saveSiteConfigAction(formData: FormData) {
  await updateSiteConfig({
    heroTitle: formData.get("heroTitle") as string,
    heroSubtitle: formData.get("heroSubtitle") as string,
    heroCtaText: formData.get("heroCtaText") as string,
    heroCtaSecondaryText: formData.get("heroCtaSecondaryText") as string,
    heroBgImage: formData.get("heroBgImage") as string,
    promoTitle: formData.get("promoTitle") as string,
    promoSubtext: formData.get("promoSubtext") as string,
  });
  revalidatePath("/");
  revalidatePath("/admin/storefront");
}

export async function toggleFeaturedAction(productId: string, featured: boolean) {
  await prisma.product.update({
    where: { id: productId, storeId: DEMO_STORE_ID },
    data: { featured },
  });
  revalidatePath("/");
  revalidatePath("/admin/storefront");
}
