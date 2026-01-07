import express from "express";
import cors from "cors";
import { env, assertEnv } from "./config/env";
import chatRouter from "./routes/chat";

assertEnv();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_, res) => res.json({ ok: true }));
app.use("/api", chatRouter);

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${env.port}`);
});


