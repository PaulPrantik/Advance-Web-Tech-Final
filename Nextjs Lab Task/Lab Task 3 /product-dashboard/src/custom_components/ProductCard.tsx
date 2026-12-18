import Link from "next/link";
import type { Product } from "@/types/product";
import Button from "./Button";

type ProductCardProps = {
  product: Product;
  onToggle?: (id: number) => Promise<void>;
  onDelete?: (id: number) => Promise<void>;
  busy?: boolean;
};

export default function ProductCard({
  product,
  onToggle,
  onDelete,
  busy,
}: ProductCardProps) {
  return (
    <article
      className={`flex flex-col gap-2 rounded-lg border border-gray-300
      bg-white p-4 text-gray-800 shadow-sm
      dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
      ${!product.isActive ? "opacity-75" : ""}`}
    >
      <h2 className="text-lg font-bold">{product.name}</h2>

      <p>Category: {product.category}</p>
      <p>Price: {Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>

      <div className="flex flex-wrap gap-2">
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium
          ${
            product.isActive
              ? "bg-green-100 text-green-800"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>

        {product.stock < 10 && (
          <span className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-700">
            Low stock
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        {onToggle && (
          <Button
            variant="secondary"
            onClick={() => onToggle(product.id)}
            disabled={busy}
          >
            Toggle Active
          </Button>
        )}

        {onDelete && (
          <Button
            variant="danger"
            onClick={() => onDelete(product.id)}
            disabled={busy}
          >
            Delete
          </Button>
        )}
      </div>

      <Link
        href={`/products/${product.id}`}
        className="text-sm text-brand-dark underline hover:text-brand dark:text-green-300"
      >
        View details
      </Link>
    </article>
  );
}