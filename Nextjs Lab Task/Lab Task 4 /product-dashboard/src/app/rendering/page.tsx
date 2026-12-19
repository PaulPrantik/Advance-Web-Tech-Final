import Link from "next/link";

export default function RenderingPage() {
  return (
    <main className="page-content">
      <h1>Rendering Methods</h1>

      <p>
        Compare different rendering methods using product data.
      </p>

      <ul className="mt-5 space-y-4">
        <li>
          <Link href="/rendering/csr" className="back-link">
            Client-Side Rendering (CSR)
          </Link>
        </li>

        <li>
          <Link href="/rendering/ssr" className="back-link">
            Server-Side Rendering (SSR)
          </Link>
        </li>

        <li>
          <Link href="/rendering/ssg" className="back-link">
            Static Site Generation (SSG)
          </Link>
        </li>
      </ul>
    </main>
  );
}