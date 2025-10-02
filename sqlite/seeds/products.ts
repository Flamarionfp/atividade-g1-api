import { Database } from "sqlite";

export const products = [
  {
    name: "Uno",
    price: 120,
    quantity: 1,
  },
  {
    name: "Palio",
    price: 130,
    quantity: 1,
  },
];

export async function createProducts(db: Database) {
  for (const product of products) {
    await db.run(
      `INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)`,
      product.name,
      product.price,
      product.quantity
    );
  }

  console.log(`Produtos criados com sucesso.`);
}
