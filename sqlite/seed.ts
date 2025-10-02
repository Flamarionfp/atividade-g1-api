import "dotenv/config";
import { Database, open } from "sqlite";
import { connectDB } from "./connect";
import { createUserAdmin } from "./seeds/admin";
import { createProducts } from "./seeds/products";

export async function execute(db: Database) {
  // await createUserAdmin(db);
  await createProducts(db);
}

(async () => {
  try {
    const db = await connectDB();

    await execute(db);

    await db.close();
  } catch (error) {
    console.error("Erro ao executar o seed:", error);
  }
})();
