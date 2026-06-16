import { prisma } from "@/lib/prisma";

export type ModuleKey =
  | "STORE"
  | "SOCIAL_COMMERCE"
  | "POS"
  | "BILLING"
  | "MARKETS"
  | "INVENTORY";

export interface ModuleDefinition {
  key: ModuleKey;
  label: string;
  description: string;
  icon: string;
}

export const MODULE_DEFINITIONS: ModuleDefinition[] = [
  {
    key: "STORE",
    label: "Online Store",
    description: "DTC storefront with product catalog, cart, and checkout",
    icon: "🛍️",
  },
  {
    key: "SOCIAL_COMMERCE",
    label: "Social Commerce",
    description: "WhatsApp, Instagram, Facebook inbox and chat-to-cart",
    icon: "💬",
  },
  {
    key: "POS",
    label: "Point of Sale",
    description: "In-store POS with barcode scanning and offline mode",
    icon: "🏪",
  },
  {
    key: "BILLING",
    label: "Subscription Billing",
    description: "Stripe-powered subscription and plan management",
    icon: "💳",
  },
  {
    key: "MARKETS",
    label: "Multi-Market",
    description: "Sell across multiple countries with per-market pricing",
    icon: "🌍",
  },
  {
    key: "INVENTORY",
    label: "Inventory",
    description: "Unified inventory management across all channels",
    icon: "📦",
  },
];

export async function getModuleConfigs(tenantId: string): Promise<Record<ModuleKey, boolean>> {
  const configs = await prisma.moduleConfig.findMany({ where: { tenantId } });

  const map = Object.fromEntries(
    MODULE_DEFINITIONS.map((m) => [m.key, true])
  ) as Record<ModuleKey, boolean>;

  for (const cfg of configs) {
    map[cfg.module as ModuleKey] = cfg.isEnabled;
  }

  return map;
}

export async function setModuleEnabled(
  tenantId: string,
  module: ModuleKey,
  isEnabled: boolean
): Promise<void> {
  await prisma.moduleConfig.upsert({
    where: { tenantId_module: { tenantId, module } },
    create: { tenantId, module, isEnabled },
    update: { isEnabled },
  });
}

export async function isModuleEnabled(tenantId: string, module: ModuleKey): Promise<boolean> {
  const cfg = await prisma.moduleConfig.findUnique({
    where: { tenantId_module: { tenantId, module } },
  });
  return cfg ? cfg.isEnabled : true; // default ON
}
