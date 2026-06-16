import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

// In production, resolve tenantId from session and fetch module config
const STORE_ENABLED = true;

export default function ProductsPage() {
  return (
    <ModuleGate
      enabled={STORE_ENABLED}
      module="STORE"
      fallback={<ModuleDisabledBanner label="Online Store" />}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Products</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            + Add Product
          </button>
        </div>
        <div className="bg-white rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr className="text-left text-gray-500">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  No products yet. Add your first product.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </ModuleGate>
  );
}
