"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import type { Product, ProductListResponse } from "@/types/product";

import { api, getApiError } from "@/services/api";
import ErrorAlert from "@/custom_components/ErrorAlert";

export default function CSRPage() {
  const [products, setProducts] = useState<Product[]>([]);
  
  const [loading, setLoading] = useState(true);
  
  const [error, setError] = useState("");
  
  const [time, setTime] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>("/products");

        setProducts(response.data.data);
        setTime(new Date().toISOString());
      } catch (error) {
        setError(getApiError(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="page-content">
      <h1>Client-Side Rendering (CSR)</h1>

      {loading && <p>Loading...</p>}

      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <>
          <p>Data Received Time: {time}</p>

          <h2 className="my-3 text-xl font-bold">
            Product List
          </h2>

          <ul className="list-disc space-y-2 pl-5">
            {products.map((product) => (
              <li key={product.id}>
                {product.name}
              </li>
            ))}
          </ul>
        </>
      )}

      <Link href="/rendering" className="back-link">
        Back to Rendering
      </Link>
    </main>
  );
}