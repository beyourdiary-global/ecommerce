import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const STORE_ENABLED = true;

export default function ShopPage() {
  return (
    <ModuleGate
      enabled={STORE_ENABLED}
      module="STORE"
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-20">
          <ModuleDisabledBanner label="Online Store" />
        </div>
      }
    >
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">All Products</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="col-span-full text-center text-gray-400 py-16">
            No products available yet.
          </div>
        </div>
      </div>
    </ModuleGate>
  );
}
