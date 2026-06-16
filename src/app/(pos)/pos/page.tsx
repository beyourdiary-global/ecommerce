import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const POS_ENABLED = true;

export default function POSPage() {
  return (
    <ModuleGate
      enabled={POS_ENABLED}
      module="POS"
      fallback={
        <div className="p-10">
          <ModuleDisabledBanner label="Point of Sale" />
        </div>
      }
    >
      <div className="flex h-[calc(100vh-56px)]">
        {/* Product grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-center gap-3 mb-4">
            <input
              type="text"
              placeholder="Search or scan barcode…"
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="col-span-full text-center text-gray-500 py-16 text-sm">
              No products. Add products in Admin → Products.
            </div>
          </div>
        </div>

        {/* Cart panel */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
          <div className="p-4 border-b border-gray-700 font-semibold">Cart</div>
          <div className="flex-1 p-4 text-sm text-gray-400 flex items-center justify-center">
            Cart is empty
          </div>
          <div className="p-4 border-t border-gray-700 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span>RM 0.00</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>RM 0.00</span>
            </div>
            <button className="w-full py-3 bg-blue-600 rounded-lg font-semibold text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              Checkout
            </button>
          </div>
        </div>
      </div>
    </ModuleGate>
  );
}
