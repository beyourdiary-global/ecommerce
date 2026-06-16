"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DEMO_STORE_ID } from "@/lib/constants";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createProductAction(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const compareAt = formData.get("compareAt") ? parseFloat(formData.get("compareAt") as string) : null;
  const imageUrl = (formData.get("imageUrl") as string).trim();
  const tagsRaw = (formData.get("tags") as string).trim();
  const featured = formData.get("featured") === "on";
  const isActive = formData.get("isActive") === "on";

  const tags = tagsRaw ? tagsRaw.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
  const slug = slugify(title);
  const sku = `SKU-${Date.now()}`;

  await prisma.product.create({
    data: {
      storeId: DEMO_STORE_ID,
      title,
      description: description || null,
      slug,
      imageUrls: JSON.stringify(imageUrl ? [imageUrl] : []),
      tags: JSON.stringify(tags),
      featured,
      isActive,
      variants: {
        create: {
          sku,
          title: "Default",
          price,
          compareAt: compareAt ?? undefined,
        },
      },
    },
  });

  redirect("/admin/products");
}

export async function updateProductAction(productId: string, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const compareAt = formData.get("compareAt") ? parseFloat(formData.get("compareAt") as string) : null;
  const imageUrl = (formData.get("imageUrl") as string).trim();
  const tagsRaw = (formData.get("tags") as string).trim();
  const featured = formData.get("featured") === "on";
  const isActive = formData.get("isActive") === "on";

  const tags = tagsRaw ? tagsRaw.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];

  const product = await prisma.product.update({
    where: { id: productId },
    data: {
      title,
      description: description || null,
      imageUrls: JSON.stringify(imageUrl ? [imageUrl] : []),
      tags: JSON.stringify(tags),
      featured,
      isActive,
    },
    include: { variants: { take: 1 } },
  });

  // Update first variant price
  if (product.variants[0]) {
    await prisma.variant.update({
      where: { id: product.variants[0].id },
      data: { price, compareAt: compareAt ?? undefined },
    });
  }

  redirect("/admin/products");
}

export async function deleteProductAction(productId: string) {
  await prisma.product.delete({ where: { id: productId } });
  redirect("/admin/products");
}
