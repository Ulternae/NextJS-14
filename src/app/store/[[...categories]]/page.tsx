import { ProductsWrapper } from "app/components/Store/ProductsWrapper";
import { getCollections, getCollectionsProducts } from "app/services/shopify/collections";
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
  const collections = await getCollections()

  let products = []
  
  if (categories && categories.length > 0) {
    const selectedCollectionId = collections?.find((c: any) => c?.handle === categories?.[0])?.id
    products = await getCollectionsProducts(selectedCollectionId);
  } else {
    products = await getProducts()
  }
  
  return (
    <ProductsWrapper products={products} />
  )

}

export default CategoriesPage