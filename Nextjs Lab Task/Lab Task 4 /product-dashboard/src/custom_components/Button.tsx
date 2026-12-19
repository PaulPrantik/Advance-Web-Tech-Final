import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "danger";
};

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const colors = {
    primary: "bg-brand text-white hover:bg-brand-dark",

    secondary:
      "bg-gray-200 text-black hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",

    danger:
      "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-950 dark:text-red-200 dark:hover:bg-red-900",
  };

  return (
    <button
      type="button"
      className={`rounded px-4 py-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${colors[variant]} ${className}`}
      {...props}
    />
  );
}