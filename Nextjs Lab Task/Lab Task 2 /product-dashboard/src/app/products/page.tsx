"use client";

import { useEffect, useState } from "react";

import type { FormEvent } from "react";
import Link from "next/link";

import ProductCard from "@/custom_components/ProductCard";

import type { Product, ProductListResponse } from "@/types/product";

import { api, getApiError } from "@/services/api";
import styles from "./products.module.css";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

        <button type="submit" disabled={loading}>
          
          Search
        
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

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