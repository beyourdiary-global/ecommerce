import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const CheckoutSchema = z.object({
  sessionId: z.string(),
  storeId: z.string(),
  items: z.array(
    z.object({ variantId: z.string(), quantity: z.number().int().positive(), unitPrice: z.number() })
  ).min(1),
  paymentMethod: z.enum(["CASH", "CARD", "QR"]),
});

function generateOrderNumber(): string {
  return `POS-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export async function POST(req: NextRequest) {
  const parsed = CheckoutSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });

  const { sessionId, storeId, items } = parsed.data;
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const [order] = await prisma.$transaction([
    prisma.order.create({
      data: {
        storeId,
        orderNumber: generateOrderNumber(),
        subtotal,
        total: subtotal,
        status: "CONFIRMED",
        paymentStatus: "PAID",
        notes: `POS session: ${sessionId}`,
        items: {
          create: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            total: i.unitPrice * i.quantity,
          })),
        },
      },
    }),
  ]);

  return NextResponse.json({ order }, { status: 201 });
}
