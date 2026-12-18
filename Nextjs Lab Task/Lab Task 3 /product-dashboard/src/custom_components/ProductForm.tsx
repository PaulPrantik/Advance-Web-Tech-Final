"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { ProductFormValues } from "@/types/product";
import Button from "./Button";

type ProductFormProps = {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  submitting: boolean;
  submitLabel: string;
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitting,
  submitLabel,
}: ProductFormProps) {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);

  const inputStyle =
    "w-full rounded border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 dark:border-gray-600 dark:text-white";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    await onSubmit(values);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg space-y-4"
      noValidate
    >
      <label className="block">
        Name
        <input
          type="text"
          className={`${inputStyle} ${
            submitted && !values.name.trim()
              ? "border-red-500!"
              : ""
          }`}
          value={values.name}
          onChange={(e) =>
            setValues({ ...values, name: e.target.value })
          }
        />
      </label>

      <label className="block">
        Description (optional)
        <textarea
          className={inputStyle}
          value={values.description}
          onChange={(e) =>
            setValues({ ...values, description: e.target.value })
          }
        />
      </label>

      <label className="block">
        Price
        <input
          type="number"
          step="0.01"
          className={`${inputStyle} ${
            submitted && Number(values.price) <= 0
              ? "border-red-500!"
              : ""
          }`}
          value={values.price}
          onChange={(e) =>
            setValues({ ...values, price: e.target.value })
          }
        />
      </label>

      <label className="block">
        Stock (optional)
        <input
          type="number"
          className={`${inputStyle} ${
            submitted && Number(values.stock) < 0
              ? "border-red-500!"
              : ""
          }`}
          value={values.stock}
          onChange={(e) =>
            setValues({ ...values, stock: e.target.value })
          }
        />
      </label>

      <label className="block">
        Category
        <input
          type="text"
          className={`${inputStyle} ${
            submitted && !values.category.trim()
              ? "border-red-500!"
              : ""
          }`}
          value={values.category}
          onChange={(e) =>
            setValues({ ...values, category: e.target.value })
          }
        />
      </label>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={values.isActive ?? true}
          onChange={(e) =>
            setValues({ ...values, isActive: e.target.checked })
          }
        />
        Active
      </label>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}