import { MongoClient, Db, Collection, Document } from "mongodb";
import { env } from "../config/env";

let client: MongoClient | null = null;
let db: Db | null = null;

export async function getMongoClient(): Promise<MongoClient> {
  if (client && client.topology?.isConnected()) return client;
  client = new MongoClient(env.mongodbUri, {
    // retryWrites is default true for Atlas; keep defaults
  });
  await client.connect();
  return client;
}

export async function getDb(): Promise<Db> {
  if (db) return db;
  const cli = await getMongoClient();
  db = cli.db(env.mongoDb);
  return db;
}

export function getCollection<TSchema extends Document = Document>(
  name: string
): Promise<Collection<TSchema>> {
  return getDb().then((database) => database.collection<TSchema>(name));
}

export type DocumentRecord = {
  title: string;
  text: string;
  embedding: number[];
  metadata?: Record<string, unknown>;
  createdAt: Date;
};

export type ConversationMessage = {
  userId: string;
  role: "user" | "assistant";
  message: string;
  timestamp: Date;
};


