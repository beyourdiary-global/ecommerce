import { type ModuleKey } from "@/lib/modules";

interface ModuleGateProps {
  enabled: boolean;
  module: ModuleKey;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Renders children only when the module is enabled for the tenant.
 * Pass `enabled` from getModuleConfigs() resolved server-side.
 */
export function ModuleGate({ enabled, module, children, fallback }: ModuleGateProps) {
  if (!enabled) {
    return fallback ? <>{fallback}</> : null;
  }
  return <>{children}</>;
}

interface ModuleDisabledBannerProps {
  label: string;
}

export function ModuleDisabledBanner({ label }: ModuleDisabledBannerProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-center">
      <span className="text-5xl">🔒</span>
      <h2 className="text-xl font-semibold text-gray-700">{label} is disabled</h2>
      <p className="text-gray-500 text-sm max-w-xs">
        This module is not active for your plan. Go to{" "}
        <strong>Settings → Modules</strong> to enable it.
      </p>
    </div>
  );
}
