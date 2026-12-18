import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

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
    <article className={styles.card}>
      <h2 className={styles.name}>{product.name}</h2>

      <p>Category: {product.category}</p>
      <p>Price: {Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>

      {onToggle && (
        <button
          type="button"
          className="action-button"
          onClick={() => onToggle(product.id)}
          disabled={busy}
        >
          Toggle Active
        </button>
      )}

      {onDelete && (
        <button
          type="button"
          className="action-button"
          onClick={() => onDelete(product.id)}
          disabled={busy}
        >
          Delete
        </button>
      )}

      <Link
        href={`/products/${product.id}`}
        className={styles.link}
      >
        View details
      </Link>
    </article>
  );
}