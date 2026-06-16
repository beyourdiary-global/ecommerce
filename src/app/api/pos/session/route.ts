import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const OpenSessionSchema = z.object({
  storeId: z.string(),
  staffId: z.string(),
  openingCash: z.number().min(0),
});

export async function POST(req: NextRequest) {
  const parsed = OpenSessionSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });

  const session = await prisma.pOSSession.create({ data: parsed.data });
  return NextResponse.json({ session }, { status: 201 });
}
