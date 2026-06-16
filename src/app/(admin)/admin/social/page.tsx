import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const SOCIAL_ENABLED = true;

export default function SocialCommercePage() {
  return (
    <ModuleGate
      enabled={SOCIAL_ENABLED}
      module="SOCIAL_COMMERCE"
      fallback={<ModuleDisabledBanner label="Social Commerce" />}
    >
      <div>
        <h1 className="text-2xl font-bold mb-6">Social Commerce</h1>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "WhatsApp", icon: "💬", color: "bg-green-50 border-green-200" },
            { label: "Instagram", icon: "📸", color: "bg-pink-50 border-pink-200" },
            { label: "Facebook", icon: "👥", color: "bg-blue-50 border-blue-200" },
          ].map((ch) => (
            <div key={ch.label} className={`rounded-xl border p-5 ${ch.color}`}>
              <div className="text-3xl mb-2">{ch.icon}</div>
              <div className="font-semibold">{ch.label}</div>
              <div className="text-sm text-gray-500 mt-1">0 active conversations</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-4 py-3 border-b border-gray-100 font-medium text-sm">
            Conversations
          </div>
          <div className="px-4 py-8 text-center text-gray-400 text-sm">
            No conversations yet.
          </div>
        </div>
      </div>
    </ModuleGate>
  );
}
