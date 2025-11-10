import { ProductsWrapper } from "app/components/Store/ProductsWrapper";
import { getCollections } from "app/services/shopify/collections";
import { getProducts } from "app/services/shopify/products";

interface CategoriesPageProps {
  params: {
    categories: string[] | undefined;
  };
  searchParams?: {
    [key: string]: string | string[] | undefined;
  };
}

const CategoriesPage = async ({ params, searchParams }: CategoriesPageProps) => {
  const { categories } = params;
  const products = await getProducts()

  return (
    <ProductsWrapper products={products} />
  )

}

export default CategoriesPage