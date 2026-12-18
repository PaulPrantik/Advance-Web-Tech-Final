import { products } from "@/data/products";

export default function Home() {
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <main className="page-content">
      <h1>Product Inventory Dashboard</h1>

      <p>Manage and monitor your product inventory.</p>

      <p>Total Products: {totalProducts}</p>
      <p>Active Products: {activeProducts}</p>
      <p>Total Stock: {totalStock}</p>
    </main>
  );
}