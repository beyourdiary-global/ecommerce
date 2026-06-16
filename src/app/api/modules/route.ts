import { NextRequest, NextResponse } from "next/server";
import { getModuleConfigs, setModuleEnabled, type ModuleKey } from "@/lib/modules";
import { z } from "zod";

const UpdateSchema = z.object({
  tenantId: z.string(),
  module: z.enum(["STORE", "SOCIAL_COMMERCE", "POS", "BILLING", "MARKETS", "INVENTORY"]),
  isEnabled: z.boolean(),
});

export async function GET(req: NextRequest) {
  const tenantId = new URL(req.url).searchParams.get("tenantId");
  if (!tenantId) return NextResponse.json({ error: "tenantId required" }, { status: 400 });

  const configs = await getModuleConfigs(tenantId);
  return NextResponse.json({ modules: configs });
}

export async function PATCH(req: NextRequest) {
  const parsed = UpdateSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });

  const { tenantId, module, isEnabled } = parsed.data;
  await setModuleEnabled(tenantId, module as ModuleKey, isEnabled);
  return NextResponse.json({ ok: true });
}
