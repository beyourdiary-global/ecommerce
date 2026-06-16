import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const CreateMarketSchema = z.object({
  tenantId: z.string(),
  name: z.string().min(1),
  country: z.string().length(2),
  currency: z.string().length(3),
  isDefault: z.boolean().default(false),
});

export async function GET(req: NextRequest) {
  const tenantId = new URL(req.url).searchParams.get("tenantId");
  if (!tenantId) return NextResponse.json({ error: "tenantId required" }, { status: 400 });

  const markets = await prisma.market.findMany({ where: { tenantId } });
  return NextResponse.json({ markets });
}

export async function POST(req: NextRequest) {
  const parsed = CreateMarketSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });

  const market = await prisma.market.create({ data: parsed.data });
  return NextResponse.json({ market }, { status: 201 });
}
