import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

export default function Button({
  variant = "primary",
  
  type = "button",
  className = "",
 
  children,
  ...props

}: ButtonProps) {
  const styles = {
    
    primary: "bg-brand text-white hover:bg-brand-dark",
    
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      className={`rounded px-4 py-2 text-sm font-medium
        cursor-pointer disabled:opacity-50
        disabled:cursor-not-allowed
        ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}