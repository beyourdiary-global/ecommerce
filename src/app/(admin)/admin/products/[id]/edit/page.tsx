import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/product-form";
import { updateProductAction } from "../../actions";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { variants: { take: 1, orderBy: { price: "asc" } } },
  });

  if (!product) notFound();

  const images: string[] = JSON.parse(product.imageUrls || "[]");
  const tags: string[] = JSON.parse(product.tags || "[]");
  const variant = product.variants[0];

  const action = updateProductAction.bind(null, id);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Products
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-8">Edit Product</h1>
      <ProductForm
        action={action}
        defaultValues={{
          title: product.title,
          description: product.description ?? "",
          price: variant?.price,
          compareAt: variant?.compareAt ?? null,
          imageUrl: images[0] ?? "",
          tags: tags.join(", "),
          featured: product.featured,
          isActive: product.isActive,
        }}
        submitLabel="Save Changes"
      />
    </div>
  );
}
