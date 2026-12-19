import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";
import ErrorAlert from "@/custom_components/ErrorAlert";
import type { Product, ProductListResponse } from "@/types/product";
import { api, getApiError } from "@/services/api";

export const dynamic = "force-static";
export const revalidate = false;

export default async function SSGPage() {
  
    let products: Product[] = [];
  
  
    let errorMessage = "";

  try {
    const response = await api.get<ProductListResponse>("/products");

    products = response.data.data;
  } catch (error) {
   
    errorMessage = getApiError(error);
  }

  return (
    <main className="page-content">
      
      <h1>Static Site Generation (SSG)</h1>

      <RenderInfo label="Static Render Time" />

     
      {errorMessage && <ErrorAlert message={errorMessage} />}

      {!errorMessage && (
        <>
          <h2 className="my-3 text-xl font-bold">
            Product List
          </h2>

          <ul className="list-disc space-y-2 pl-5">
            
            {products.map((product) => (
              
              <li key={product.id}>
               
                {product.name}
              </li>
            ))}
          </ul>
        </>
      )}

      <Link href="/rendering" className="back-link">
        Back to Rendering
      </Link>
    </main>
  );
}