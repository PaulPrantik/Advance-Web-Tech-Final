"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { ProductFormValues } from "@/types/product";
import styles from "./ProductForm.module.css";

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <label className={styles.field}>
        Name
        <input
          type="text"
          value={values.name}
          onChange={(e) =>
            setValues({ ...values, name: e.target.value })
          }
        />
      </label>

      <label className={styles.field}>
        Description (optional)
        <textarea
          value={values.description}
          onChange={(e) =>
            setValues({ ...values, description: e.target.value })
          }
        />
      </label>

      <label className={styles.field}>
        Price
        <input
          type="number"
          step="0.01"
          value={values.price}
          onChange={(e) =>
            setValues({ ...values, price: e.target.value })
          }
        />
      </label>

      <label className={styles.field}>
        Stock (optional)
        <input
          type="number"
          value={values.stock}
          onChange={(e) =>
            setValues({ ...values, stock: e.target.value })
          }
        />
      </label>

      <label className={styles.field}>
        Category
        <input
          type="text"
          value={values.category}
          onChange={(e) =>
            setValues({ ...values, category: e.target.value })
          }
        />
      </label>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={values.isActive ?? true}
          onChange={(e) =>
            setValues({ ...values, isActive: e.target.checked })
          }
        />
        Active
      </label>

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}