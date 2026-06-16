import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const conversationId = new URL(req.url).searchParams.get("conversationId");
  if (!conversationId) return NextResponse.json({ error: "conversationId required" }, { status: 400 });

  const messages = await prisma.socialMessage.findMany({
    where: { conversationId },
    orderBy: { sentAt: "asc" },
  });

  return NextResponse.json({ messages });
}

export async function POST(req: NextRequest) {
  const { conversationId, content, direction = "outbound" } = await req.json();

  if (!conversationId || !content) {
    return NextResponse.json({ error: "conversationId and content required" }, { status: 400 });
  }

  const message = await prisma.socialMessage.create({
    data: { conversationId, content, direction },
  });

  return NextResponse.json({ message }, { status: 201 });
}
