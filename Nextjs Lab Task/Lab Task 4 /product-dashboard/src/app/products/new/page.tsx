"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import ErrorAlert from "@/custom_components/ErrorAlert";
import type { ProductFormValues } from "@/types/product";
import { api, getApiError } from "@/services/api";

const initialValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
};

export default function NewProductPage() {
  const router = useRouter();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(values: ProductFormValues) {
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: values.name.trim(),
        description: values.description.trim() || undefined,
        price: Number(values.price),
        stock: values.stock.trim()
          ? Number(values.stock)
          : undefined,
        category: values.category.trim(),
        isActive: values.isActive,
      };

      await api.post("/products", payload);

      router.push("/products");
    } catch (error) {
      setError(getApiError(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-content">
      <h1>Add Product</h1>

      {error && <ErrorAlert message={error} />}

      <ProductForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Create Product"
      />

      <Link href="/products" className="back-link">
        Back to products
      </Link>
    </main>
  );
}