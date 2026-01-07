import { getCollection, DocumentRecord } from "../db/mongo";
import { OpenAIEmbeddings } from "@langchain/openai";

const embeddings = new OpenAIEmbeddings({});

export async function embedQuery(query: string): Promise<number[]> {
  const [vector] = await embeddings.embedDocuments([query]);
  return vector;
}

export async function semanticRetrieve(
  query: string,
  k = 5
): Promise<DocumentRecord[]> {
  const col = await getCollection<DocumentRecord>("documents");
  const queryVector = await embedQuery(query);
  // MongoDB Atlas Vector Search using $vectorSearch aggregation stage
  const pipeline = [
    {
      $vectorSearch: {
        queryVector,
        path: "embedding",
        numCandidates: Math.max(k * 20, 200),
        limit: k,
        index: "vector_index", // Ensure this index exists in Atlas
      },
    },
    {
      $project: {
        title: 1,
        text: 1,
        embedding: 0,
        metadata: 1,
        createdAt: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ];

  const results = await col.aggregate<DocumentRecord>(pipeline as any).toArray();
  return results;
}


