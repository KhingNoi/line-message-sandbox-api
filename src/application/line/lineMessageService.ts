import { lineClient } from "../../infrastructure/line/lineClient.js";
import { createBillFlexMessage } from "./lineFlexMessageTemplate.js";
import type { TextEventMessage, MessageEvent } from "@line/bot-sdk";

export const handleLineMessage = async (event: MessageEvent) => {
  if (event.message.type !== "text") return;

  const message = (event.message as TextEventMessage).text.trim();

  if (message === "เช็คบิล") {
    await lineClient.replyMessage({
      replyToken: event.replyToken,
      messages: [createBillFlexMessage()],
    });
  }
};
