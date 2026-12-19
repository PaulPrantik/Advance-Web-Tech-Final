"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import ProductCard from "@/custom_components/ProductCard";
import ProductSkeleton from "@/custom_components/ProductSkeleton";

import ErrorAlert from "@/custom_components/ErrorAlert";

import type { Product, ProductListResponse } from "@/types/product";
import { api, getApiError } from "@/services/api";
import styles from "../../products.module.css";

export default function CategoryPage() {
  const { category: rawCategory } = useParams<{ category: string }>();
  const category = decodeURIComponent(rawCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>(
          `/products/category/${encodeURIComponent(category)}`
        );

        setProducts(response.data.data);
        setError("");
      } catch (error) {
        setProducts([]);
        setError(getApiError(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [category]);

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>{category} Products</h1>

      <Link href="/products" className="back-link">
        Back to products
      </Link>

      {loading && <ProductSkeleton />}

      {error && <ErrorAlert message={error} />}

      {!loading && !error && products.length === 0 && (
        <p>No products yet</p>
      )}

      {!loading && !error && (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}