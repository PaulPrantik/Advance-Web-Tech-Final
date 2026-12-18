"use client";

import { useEffect, useState } from "react";
import type { Product, ProductListResponse } from "@/types/product";

import { api, getApiError } from "@/services/api";

import ProductSkeleton from "@/custom_components/ProductSkeleton";

import ErrorAlert from "@/custom_components/ErrorAlert";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
           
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

  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <main className="mx-auto max-w-4xl space-y-3 p-5">
    <h1 className="text-3xl font-bold text-brand-dark dark:text-green-300">
  Product Inventory Dashboard
</h1>

      <p>Manage and monitor your product inventory.</p>

      {loading && <ProductSkeleton />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <>
          <p>Total Products: {totalProducts}</p>
          <p>Active Products: {activeProducts}</p>
          <p>Total Stock: {totalStock}</p>
        </>
      )}
    </main>
  );
}