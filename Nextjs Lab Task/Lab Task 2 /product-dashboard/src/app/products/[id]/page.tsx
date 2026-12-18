"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";
import Link from "next/link";


import type { Product, ProductResponse } from "@/types/product";

import { api, getApiError } from "@/services/api";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<ProductResponse>(
          `/products/${id}`
        );

        setProduct(response.data.data);
        setError("");
      } catch (error) {
        setProduct(null);
        setError(getApiError(error));
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  return (
    <main className="page-content">
      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {product && (
        <>
          <h1>{product.name}</h1>

          <p>ID: {product.id}</p>
          <p>Category: {product.category}</p>
          <p>Price: {Number(product.price).toFixed(2)}</p>
          <p>Stock: {product.stock}</p>
          <p>Description: {product.description ?? "No description"}</p>
          <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
          <p>Created At: {product.createdAt}</p>
          <p>Updated At: {product.updatedAt}</p>
        </>
      )}

      <Link href="/products" className="back-link">
        Back to products
      </Link>
    </main>
  );
}