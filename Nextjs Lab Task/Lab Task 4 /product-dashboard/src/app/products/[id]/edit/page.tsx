"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import ErrorAlert from "@/custom_components/ErrorAlert";
import type {
  Product,
  ProductResponse,
  ProductFormValues,
} from "@/types/product";
import { api, getApiError } from "@/services/api";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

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
        setError(getApiError(error));
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleSubmit(values: ProductFormValues) {
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: values.name.trim(),
        description: values.description.trim() || null,
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category.trim(),
        isActive: values.isActive ?? true,
      };

      await api.put(`/products/${id}`, payload);

      router.push(`/products/${id}`);
    } catch (error) {
      setError(getApiError(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-content">
      <h1>Edit Product</h1>

      {loading && <ProductSkeleton />}

      {error && <ErrorAlert message={error} />}

      {product && (
        <ProductForm
          key={product.id}
          initialValues={{
            name: product.name,
            description: product.description ?? "",
            price: String(product.price),
            stock: String(product.stock),
            category: product.category,
            isActive: product.isActive,
          }}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Update Product"
        />
      )}

      <Link href={`/products/${id}`} className="back-link">
        Back to product details
      </Link>
    </main>
  );
}