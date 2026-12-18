"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PriceStockForm from "@/custom_components/PriceStockForm";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import ErrorAlert from "@/custom_components/ErrorAlert";
import Button from "@/custom_components/Button";
import type { Product, ProductResponse } from "@/types/product";
import { api, getApiError } from "@/services/api";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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

  async function handleUpdate(price: number, stock: number) {
    setSubmitting(true);
    setError("");

    try {
      await api.patch(`/products/${id}`, {
        price,
        stock,
      });

      const response = await api.get<ProductResponse>(
        `/products/${id}`
      );

      setProduct(response.data.data);
    } catch (error) {
      setError(getApiError(error));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle() {
    setSubmitting(true);
    setError("");

    try {
      await api.patch(`/products/${id}/toggle`);

      const response = await api.get<ProductResponse>(
        `/products/${id}`
      );

      setProduct(response.data.data);
    } catch (error) {
      setError(getApiError(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-content">
      {loading && <ProductSkeleton />}

      {error && <ErrorAlert message={error} />}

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

          <Button
            variant="secondary"
            onClick={handleToggle}
            disabled={submitting}
          >
            Toggle Active
          </Button>

          <p>
            <Link
              href={`/products/${id}/edit`}
              className="back-link"
            >
              Edit Product
            </Link>
          </p>

          <PriceStockForm
            key={`${product.id}-${product.price}-${product.stock}`}
            price={product.price}
            stock={product.stock}
            onSubmit={handleUpdate}
            submitting={submitting}
          />
        </>
      )}

      <Link href="/products" className="back-link">
        Back to products
      </Link>
    </main>
  );
}