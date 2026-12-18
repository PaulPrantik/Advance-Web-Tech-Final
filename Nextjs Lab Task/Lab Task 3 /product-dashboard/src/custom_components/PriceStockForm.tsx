"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./PriceStockForm.module.css";

type PriceStockFormProps = {
  price: number | string;
  stock: number;
  onSubmit: (price: number, stock: number) => Promise<void>;
  submitting: boolean;
};

export default function PriceStockForm({
  price,
  stock,
  onSubmit,
  submitting,
}: PriceStockFormProps) {
  const [newPrice, setNewPrice] = useState(String(price));
  const [newStock, setNewStock] = useState(String(stock));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await onSubmit(Number(newPrice), Number(newStock));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.form}
      noValidate
    >
      <h2>Update Price and Stock</h2>

      <label>
        Price
        <input
          type="number"
          step="0.01"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
      </label>

      <label>
        Stock
        <input
          type="number"
          value={newStock}
          onChange={(e) => setNewStock(e.target.value)}
        />
      </label>

      <button type="submit" disabled={submitting}>
        {submitting ? "Updating..." : "Update"}
      </button>
    </form>
  );
}