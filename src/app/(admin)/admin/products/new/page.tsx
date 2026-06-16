import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";
import { createProductAction } from "../actions";

export default function NewProductPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Products
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-8">Add Product</h1>
      <ProductForm action={createProductAction} submitLabel="Create Product" />
    </div>
  );
}
