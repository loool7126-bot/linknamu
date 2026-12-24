import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

// 요청마다 새로 연결하지 않도록 클라이언트 하나를 재사용한다.
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  globalForMongo.mongoClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      // 연결에 실패한 클라이언트는 버리고 다음 요청에서 새로 연결한다.
      globalForMongo.mongoClientPromise = undefined;
      throw error;
    });
  const client = await globalForMongo.mongoClientPromise;
  return client.db("linknamu");
}
