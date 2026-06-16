import { MODULE_DEFINITIONS } from "@/lib/modules";
import { ModuleToggleCard } from "./module-toggle-card";

export default function ModuleSettingsPage() {
  // All modules default to enabled until DB is seeded
  const enabledMap = Object.fromEntries(MODULE_DEFINITIONS.map((m) => [m.key, true]));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Modules</h1>
        <p className="text-gray-500 text-sm mt-1">
          Control which features are visible and active for your store.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULE_DEFINITIONS.map((mod) => (
          <ModuleToggleCard
            key={mod.key}
            module={mod}
            enabled={enabledMap[mod.key] ?? true}
          />
        ))}
      </div>
    </div>
  );
}
