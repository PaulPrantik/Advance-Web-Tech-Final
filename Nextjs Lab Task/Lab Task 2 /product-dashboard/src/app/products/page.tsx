import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
import styles from "./products.module.css";

export default function ProductsPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Products</h1>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}