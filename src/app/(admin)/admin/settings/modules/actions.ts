"use server";

import { setModuleEnabled, type ModuleKey } from "@/lib/modules";

// Hardcoded tenant for now; replace with session-based tenantId
const PLACEHOLDER_TENANT_ID = "demo-tenant";

export async function toggleModuleAction(module: ModuleKey, isEnabled: boolean): Promise<void> {
  await setModuleEnabled(PLACEHOLDER_TENANT_ID, module, isEnabled);
}
