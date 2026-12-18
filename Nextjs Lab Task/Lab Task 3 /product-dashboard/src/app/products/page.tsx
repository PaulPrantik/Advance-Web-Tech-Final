"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import Button from "@/custom_components/Button";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import ErrorAlert from "@/custom_components/ErrorAlert";
import type {
  Product,

  ProductListResponse,
  
  ProductResponse,
} from "@/types/product";
import { api, getApiError } from "@/services/api";
import styles from "./products.module.css";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>("/products");
        setProducts(response.data.data);
      } catch (error) {
        setError(getApiError(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setActionError("");

    try {
      const response = keyword.trim()
        ? await api.get<ProductListResponse>("/products/search", {
            params: { keyword: keyword.trim() },
          })
        : await api.get<ProductListResponse>("/products");

      setProducts(response.data.data);
    } catch (error) {
      setProducts([]);
      setError(getApiError(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(id: number) {
    setBusy(true);
    setActionError("");

    try {
      await api.patch(`/products/${id}/toggle`);

      const response = await api.get<ProductResponse>(
        `/products/${id}`
      );

      const updatedProduct = response.data.data;

      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product.id === id ? updatedProduct : product
        )
      );
    } catch (error) {
      setActionError(getApiError(error));
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    setBusy(true);
    setActionError("");

    try {
      await api.delete(`/products/${id}`);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== id)
      );
    } catch (error) {
      setActionError(getApiError(error));
    } finally {
      setBusy(false);
    }
  }

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Products</h1>

      <Link href="/products/new" className="back-link">
        Add Product
      </Link>

      <div className={styles.categories}>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/products/category/${encodeURIComponent(category)}`}
          >
            {category}
          </Link>
        ))}
      </div>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <label htmlFor="search">Search products</label>

        <input
          id="search"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Enter product name"
        />

        <Button type="submit" disabled={loading || busy}>
          Search
        </Button>
      </form>

      {loading && <ProductSkeleton />}

      {error && <ErrorAlert message={error} />}

      {actionError && <ErrorAlert message={actionError} />}

      {!loading && !error && products.length === 0 && (
        <p>No products yet</p>
      )}

      {!loading && !error && (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggle={handleToggle}
              onDelete={handleDelete}
              busy={busy}
            />
            
            
            ))}
        </div>
      )}
    </main>
  );
}