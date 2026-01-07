import { ChatOpenAI } from "@langchain/openai";
import { openAI_API_KEY } from "../config/config.js";
// Meanings of the parameters are given in the documentation of the ChatOpenAI class

const modal = new ChatOpenAI({
  openAIApiKey: openAI_API_KEY, // OpenAI API key
  temperature: 0.7, // Temperature for the model
  model: "gpt-4o-mini", // Model to use
  maxTokens: 1000, // Maximum number of tokens to generate
  topP: 1, // Top P for the model
  frequencyPenalty: 0, // Frequency penalty for the model
  presencePenalty: 0, // Presence penalty for the model
  stop: ["\n"], // Stop for the model
  n: 1, // Number of completions to generate
  stream: false, // Stream for the model
  logprobs: null, // Log probabilities for the model
  echo: false, // Echo for the model
  logitBias: null, // Logit bias for the model
  completion_config: null, // Completion config for the model 
  response_format: null, // Response format for the model
  seed: null, // Seed for the model         
  cache: true, // Cache for the model
  timeout: null, // Timeout for the model
  user: null,
  tools: null, // Tools for the model
  toolChoice: "auto", // Tool choice for the model
  allowFallback: true, // Allow fallback for the model
  verbose: false, // Verbose for the model
  promptTemplate: null, // Prompt template for the model
  promptTemplateVersion: "v1", // Prompt template version for the model
  promptTemplateSchema: null, // Prompt template schema for the model
  promptTemplateSchemaVersion: "v1",// Prompt template schema version for the model
});

// Export the modal instance for use in controllers
export default modal;
