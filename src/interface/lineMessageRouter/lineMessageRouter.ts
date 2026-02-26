import { Router } from "express";
import { ENV } from "../../config/env.js";
import { middleware, type MiddlewareConfig } from "@line/bot-sdk";
import type { MessageEvent } from "@line/bot-sdk";
import { handleLineMessage } from "../../application/line/lineMessageService.js";

const config: MiddlewareConfig = {
  channelSecret: ENV.LINE_CHANNEL_SECRET,
};

export const lineMessageRouter = Router();

lineMessageRouter.post(
  "/generateBill",
  middleware(config),
  async (req, res) => {
    const events: MessageEvent[] = req.body.events;
    console.log(req.body);

    console.log("userId >>>>", events);

    await Promise.all(events.map(handleLineMessage));
    res.status(200).send("OK");
  },
);
