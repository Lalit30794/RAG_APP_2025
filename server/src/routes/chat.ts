import { Router, Request, Response } from "express";
import { z } from "zod";
import { runAgent } from "../agent/graph";
import { getCollection, ConversationMessage } from "../db/mongo";

const router = Router();

const bodySchema = z.object({
  message: z.string().min(1),
  userId: z.string().min(1),
});

router.post("/chat", async (req: Request, res: Response) => {
  const parse = bodySchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: "Invalid payload", details: parse.error.flatten() });
  }

  const { message, userId } = parse.data;

  try {
    const conversations = await getCollection<ConversationMessage>("conversations");
    await conversations.insertOne({ userId, role: "user", message, timestamp: new Date() });

    const { reply, contextDocs } = await runAgent(userId, message);

    await conversations.insertOne({ userId, role: "assistant", message: reply, timestamp: new Date() });

    return res.json({ reply, context: contextDocs });
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.error("/api/chat error", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;


