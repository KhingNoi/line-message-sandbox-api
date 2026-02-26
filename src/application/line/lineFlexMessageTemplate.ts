import type { messagingApi } from "@line/bot-sdk";

type FlexMessage = messagingApi.FlexMessage;

export const createBillFlexMessage = (): FlexMessage => ({
  type: "flex",
  altText: "ใบเสร็จของคุณ",
  contents: {
    type: "bubble",
    hero: {
      type: "image",
      url: "https://www.samitivejsriracha.com/html/landing_page/images/logo-collab-sriracha.png",
      size: "full",
      aspectRatio: "3:1",
      aspectMode: "cover",
    },
    body: {
      type: "box",
      layout: "vertical",
      contents: [
        {
          type: "text",
          text: "ใบเสร็จ",
          weight: "bold",
          size: "xl",
          align: "center",
          margin: "md",
        },
        {
          type: "separator",
          margin: "md",
        },
        {
          type: "box",
          layout: "vertical",
          margin: "md",
          contents: [
            {
              type: "box",
              layout: "horizontal",
              contents: [
                {
                  type: "text",
                  text: "รายการ A",
                  size: "sm",
                  color: "#555555",
                  flex: 1,
                },
                {
                  type: "text",
                  text: "100",
                  size: "sm",
                  color: "#111111",
                  align: "end",
                },
              ],
            },
            {
              type: "box",
              layout: "horizontal",
              margin: "sm",
              contents: [
                {
                  type: "text",
                  text: "รายการ B",
                  size: "sm",
                  color: "#555555",
                  flex: 1,
                },
                {
                  type: "text",
                  text: "200",
                  size: "sm",
                  color: "#111111",
                  align: "end",
                },
              ],
            },
          ],
        },
        {
          type: "separator",
          margin: "md",
        },
        {
          type: "box",
          layout: "horizontal",
          margin: "md",
          contents: [
            { type: "text", text: "รวม", weight: "bold", flex: 1 },
            { type: "text", text: "300", weight: "bold", align: "end" },
          ],
        },
      ],
    },
    footer: {
      type: "box",
      layout: "vertical",
      contents: [
        {
          type: "button",
          style: "primary",
          action: {
            type: "uri",
            label: "ชำระเงิน",
            uri: "https://google.com",
          },
        },
      ],
    },
  },
});
