import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const POS_ENABLED = true;

export default function POSAdminPage() {
  return (
    <ModuleGate
      enabled={POS_ENABLED}
      module="POS"
      fallback={<ModuleDisabledBanner label="Point of Sale" />}
    >
      <div>
        <h1 className="text-2xl font-bold mb-6">Point of Sale</h1>
        <div className="flex gap-4 mb-6">
          <a
            href="/pos"
            className="px-5 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Open POS App →
          </a>
        </div>
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-4 py-3 border-b border-gray-100 font-medium text-sm">
            Recent Sessions
          </div>
          <div className="px-4 py-8 text-center text-gray-400 text-sm">No sessions yet.</div>
        </div>
      </div>
    </ModuleGate>
  );
}
