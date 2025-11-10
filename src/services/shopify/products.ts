import { env } from "app/app/config/env";
import { shopifyUrls } from "./urls";

const getProducts = async () => {
  try {
    const res = await fetch(shopifyUrls.products.all, {
      headers: new Headers(
        {
          'X-Shopify-Access-Token': env.SHOPIFY_TOKEN,
        }
      )
    })

    const data = await res.json();
    return data.products;
  } catch (error) {
    console.log("Error fetching products:", error);
    return []
  }

}

export { getProducts };