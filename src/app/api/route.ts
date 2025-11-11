import { getProducts } from "app/services/shopify/products";

const GET = async () => {
  const products = await getProducts();

  return Response.json({ products });
}

export { GET };