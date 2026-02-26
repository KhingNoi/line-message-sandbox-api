// src/config/env.ts
import { parseEnv, port, z } from "znv";

const envSchema = {
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: port().default(3001),
  LINE_CHANNEL_ACCESS_TOKEN: z.string(),
  LINE_CHANNEL_SECRET: z.string(),
};

export const ENV = parseEnv(process.env, envSchema);
