import { Router, type IRouter } from "express";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";

const router: IRouter = Router();

// Placeholder AI responses for the chat interface
// AI integration point: Replace with actual LLM/AI model integration
// Future: Connect to OpenAI, Anthropic, or local LLM for real quality control insights
const dummyReplies = [
  "Based on the current inspection data, the defect rate is within acceptable limits at 1.82%. Surface scratches remain the most common issue — I recommend reviewing the handling procedures in line 3.",
  "Looking at the batch data, BATCH-2024-003 is currently processing with a 99% pass rate, which is excellent. No immediate action required.",
  "The weekly trend shows a spike in defects on Wednesday. This could correlate with the shift change at 2 PM. I recommend cross-referencing operator logs for that period.",
  "Alert: 7 unread notifications detected. The most critical is the elevated reject rate in Batch 2024-005 at 14.35%. Please review and initiate a root cause analysis.",
  "I can help you generate a detailed defect analysis report. Please specify the date range and product line you'd like to investigate.",
  "Based on historical data, dimensional errors typically peak at the start of a new material lot. Consider scheduling a calibration check on the measurement instruments.",
  "The color deviation defects (43 cases) may be related to temperature variance in the coating process. Check the furnace calibration logs from this week.",
  "Great question! The quality control system is currently in placeholder mode. Once the AI/ML models are integrated, I'll be able to provide real-time predictive quality insights.",
];

// POST /chat - Handles chat messages and returns a dummy AI reply
router.post("/chat", (req, res) => {
  const body = SendChatMessageBody.parse(req.body);

  req.log.info({ messageLength: body.message.length }, "Chat message received");

  // Placeholder: Return a random contextual dummy response
  // TODO: Replace with real AI model call (e.g., OpenAI GPT, Anthropic Claude, local LLM)
  const randomReply = dummyReplies[Math.floor(Math.random() * dummyReplies.length)];

  const data = SendChatMessageResponse.parse({
    reply: randomReply,
    role: "assistant",
    timestamp: new Date().toISOString(),
  });

  res.json(data);
});

export default router;
