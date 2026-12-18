import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetails({
  params,
}: ProductDetailsProps) {
  const { id } = await params;

  const product = products.find(
    (item) => String(item.id) === id
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="page-content">
      <h1>{product.name}</h1>

      <p>ID: {product.id}</p>
      <p>Category: {product.category}</p>
      <p>Price: {Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created At: {product.createdAt}</p>
      <p>Updated At: {product.updatedAt}</p>

      <Link href="/products" className="back-link">
        Back to products
      </Link>
    </main>
  );
}