"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Button from "./Button";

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
  const [submitted, setSubmitted] = useState(false);

  const inputStyle =
    "w-full rounded border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 dark:border-gray-600 dark:text-white";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (!newPrice.trim() || !newStock.trim()) {
      return;
    }

    await onSubmit(Number(newPrice), Number(newStock));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="my-5 max-w-sm space-y-3"
      noValidate
    >
      <h2 className="text-lg font-bold">
        Update Price and Stock
      </h2>

      <label className="block">
        Price
        <input
          type="number"
          step="0.01"
          className={`${inputStyle} ${
            submitted && Number(newPrice) <= 0
              ? "border-red-500!"
              : ""
          }`}
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
      </label>

      <label className="block">
        Stock
        <input
          type="number"
          className={`${inputStyle} ${
            submitted && (!newStock.trim() || Number(newStock) < 0)
              ? "border-red-500!"
              : ""
          }`}
          value={newStock}
          onChange={(e) => setNewStock(e.target.value)}
        />
      </label>

      {submitted && (!newPrice.trim() || !newStock.trim()) && (
        <p className="text-sm text-red-600">
          Price and stock are required.
        </p>
      )}

      <Button type="submit" disabled={submitting}>
        {submitting ? "Updating..." : "Update"}
      </Button>
    </form>
  );
}