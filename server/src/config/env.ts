import dotenv from "dotenv";

dotenv.config();

export const env = {
  mongodbUri: process.env.MONGODB_URI || "",
  mongoDb: process.env.MONGO_DB || "",
  openaiApiKey: process.env.OPENAI_API_KEY || "",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
  port: parseInt(process.env.PORT || "4000", 10),
};

export function assertEnv(): void {
  const missing: string[] = [];
  if (!env.mongodbUri) missing.push("MONGODB_URI");
  if (!env.mongoDb) missing.push("MONGO_DB");
  if (!env.openaiApiKey) missing.push("OPENAI_API_KEY");
  if (!env.langsmithApiKey) missing.push("LANGSMITH_API_KEY");
  if (missing.length > 0) {
    // eslint-disable-next-line no-console
    console.warn(
      `Warning: Missing environment variables: ${missing.join(", ")}. Some functionality may not work until provided.`
    );
  }

  // Enable LangSmith tracing if API key provided
  if (env.langsmithApiKey) {
    process.env.LANGCHAIN_TRACING_V2 = process.env.LANGCHAIN_TRACING_V2 || "true";
    // LangChain JS reads LANGSMITH_API_KEY directly as well
  }
}


