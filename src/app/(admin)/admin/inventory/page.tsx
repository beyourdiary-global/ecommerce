import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const INVENTORY_ENABLED = true;

export default function InventoryPage() {
  return (
    <ModuleGate
      enabled={INVENTORY_ENABLED}
      module="INVENTORY"
      fallback={<ModuleDisabledBanner label="Inventory" />}
    >
      <div>
        <h1 className="text-2xl font-bold mb-6">Inventory</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-gray-500 text-sm">
            Unified inventory across online store, POS, and social channels.
          </p>
          <div className="mt-4 text-center text-gray-400 py-8">No inventory records.</div>
        </div>
      </div>
    </ModuleGate>
  );
}
