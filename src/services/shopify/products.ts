import { env } from "app/app/config/env";
import { shopifyUrls } from "./urls";

const getProducts = async (id?: string): Promise<ProductType[]> => {


  try {
    const apiUrl = shopifyUrls.products.all.concat(id ? `?ids=${id}` : '');

    const res = await fetch(apiUrl, {
      headers: new Headers(
        {
          'X-Shopify-Access-Token': env.SHOPIFY_TOKEN,
        }
      )
    })

    const { products } = await res.json();
    const transformedProducts: ProductType[] = products.map((product: any) => ({
      id: product.id,
      gql_id: product.variants[0].admin_graphql_api_id,
      title: product.title,
      description: product.body_html,
      price: product.variants[0].price,
      image: product.images[0].src,
      quantity: product.variants[0].inventory_quantity,
      handle: product.handle,
      tags: product.tags,
    }));

    return transformedProducts;
  } catch (error) {
    console.log("Error fetching products:", error);
    return []
  }

}

const getMainProducts = async () => {
  const response = await fetch(shopifyUrls.products.mainProducts, {
    headers: new Headers({
      'X-Shopify-Access-Token': env.SHOPIFY_TOKEN
    }),
    cache: "force-cache",
    // cache: 'no-cache',
    //next: { revalidate: 10 } // recargar la cache cada 10 segundos
    next: {
      tags: ['main-products'] // invalidar la cache con tags
    }
  })

  const { products } = await response.json()
  console.log(products);
  return products
}

export { getProducts, getMainProducts };