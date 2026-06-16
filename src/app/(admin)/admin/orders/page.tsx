import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const STORE_ENABLED = true;

export default function OrdersPage() {
  return (
    <ModuleGate
      enabled={STORE_ENABLED}
      module="STORE"
      fallback={<ModuleDisabledBanner label="Online Store" />}
    >
      <div>
        <h1 className="text-2xl font-bold mb-6">Orders</h1>
        <div className="bg-white rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr className="text-left text-gray-500">
                <th className="px-4 py-3 font-medium">Order #</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Payment</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                  No orders yet.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </ModuleGate>
  );
}
