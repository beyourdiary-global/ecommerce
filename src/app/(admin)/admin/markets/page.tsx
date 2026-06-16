import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const MARKETS_ENABLED = true;

export default function MarketsPage() {
  return (
    <ModuleGate
      enabled={MARKETS_ENABLED}
      module="MARKETS"
      fallback={<ModuleDisabledBanner label="Multi-Market" />}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Markets</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            + Add Market
          </button>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          <div className="px-4 py-8 text-center text-gray-400 text-sm">No markets configured.</div>
        </div>
      </div>
    </ModuleGate>
  );
}
