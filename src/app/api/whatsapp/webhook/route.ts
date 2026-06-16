import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Meta webhook verification
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// Incoming message handler
export async function POST(req: NextRequest) {
  const payload = await req.json();

  const entries = payload?.entry ?? [];
  for (const entry of entries) {
    const changes = entry?.changes ?? [];
    for (const change of changes) {
      const messages = change?.value?.messages ?? [];
      for (const msg of messages) {
        const from: string = msg.from;
        const text: string = msg.text?.body ?? "";

        // Upsert conversation
        const conversation = await prisma.socialConversation.upsert({
          where: { channel_externalId: { channel: "WHATSAPP", externalId: from } },
          create: { channel: "WHATSAPP", externalId: from },
          update: {},
        });

        await prisma.socialMessage.create({
          data: {
            conversationId: conversation.id,
            direction: "inbound",
            content: text,
          },
        });
      }
    }
  }

  return NextResponse.json({ ok: true });
}
