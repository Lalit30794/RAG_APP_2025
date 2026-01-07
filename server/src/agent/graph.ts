import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { semanticRetrieve } from "../services/vectorSearch";
import { StateGraph, START, END } from "@langchain/langgraph";

type AgentState = {
  userId: string;
  input: string;
  contextDocs: { title: string; text: string }[];
  reply?: string;
};

const llm = new ChatOpenAI({ modelName: "gpt-4o-mini" });

async function retrieveNode(state: AgentState): Promise<AgentState> {
  const docs = await semanticRetrieve(state.input, 5);
  return { ...state, contextDocs: docs.map((d) => ({ title: d.title, text: d.text })) };
}

async function generateNode(state: AgentState): Promise<AgentState> {
  const context = (state.contextDocs || [])
    .map((d, i) => `(${i + 1}) ${d.title}\n${d.text}`)
    .join("\n\n");

  const system = new SystemMessage(
    "You are a helpful assistant. Use context snippets when relevant. If you use context, cite snippet numbers."
  );
  const messages = [
    system,
    new HumanMessage(`Context:\n${context || "(no relevant context)"}\n\nUser (${state.userId}) says: ${state.input}`),
  ];
  const res = await llm.invoke(messages);
  const reply = (res as AIMessage).content?.toString?.() ?? String(res);
  return { ...state, reply };
}

// Build a simple two-node graph: START -> retrieve -> generate -> END
const builder = new StateGraph<AgentState>({ channels: {} });
builder.addNode("retrieve", retrieveNode);
builder.addNode("generate", generateNode);
builder.addEdge(START, "retrieve");
builder.addEdge("retrieve", "generate");
builder.addEdge("generate", END);

const graph = builder.compile();

export async function runAgent(
  userId: string,
  message: string
): Promise<{ reply: string; contextDocs: { title: string; text: string }[] }> {
  const result = await graph.invoke({ userId, input: message, contextDocs: [] });
  return { reply: result.reply || "", contextDocs: result.contextDocs || [] };
}


