import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-content">
      <h1>404 - Not Found</h1>

      <p>The requested page or product could not be found.</p>

      <Link href="/products" className="back-link">
        Back to products
      </Link>
    </main>
  );
}