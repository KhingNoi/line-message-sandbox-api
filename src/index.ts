import "dotenv/config";
import express from "express";
import { ENV } from "./config/env.js";
import { lineMessageRouter } from "./interface/lineMessageRouter/lineMessageRouter.js";

const app = express();

app.use("/line", lineMessageRouter);

app.get("/", (req, res) => {
  res.json({ message: "Hello World!" });
});

app.listen(ENV.PORT, () => {
  console.log(`Server running at http://localhost:${ENV.PORT}`);
});
