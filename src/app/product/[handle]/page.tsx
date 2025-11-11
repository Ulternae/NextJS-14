import { ProductView } from "app/components/product/ProductView";
import { getProducts } from "app/services/shopify/products";
import { redirect } from "next/navigation";

interface IProductPage {
  searchParams?: {
    id: string;
  };
}

export async function generateMetadata({ searchParams }: IProductPage) {
  const id = searchParams?.id;
  const products = await getProducts(id)
  const product = products[0];
  return {
    title: product?.title || "Product not found",
    description: product?.description || "No description available",
    keywords: product?.tags || [],
    openGraph: {
      images: [product.image]
    }
  };
}

const ProductPage = async ({ searchParams }: IProductPage) => {
  
  const id = searchParams?.id;
  const products = await getProducts(id)
  const product = products[0];
  // userParams , useSearchpARAMS, FORMAS DE obtener datos de la url
  console.log("Search params:", searchParams, product);  

  if (!id || !product) {
    redirect("/store");
  }

  return <ProductView product={product} />
}

export default ProductPage;