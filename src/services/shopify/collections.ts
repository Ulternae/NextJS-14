import { env } from "app/app/config/env";
import { shopifyUrls } from "./urls";

const getCollections = async () => {

  try {
    const res = await fetch(shopifyUrls.collections.all, {
      headers: new Headers(
        {
          'X-Shopify-Access-Token': env.SHOPIFY_TOKEN,
        }
      )
    })

    const { smart_collections } = await res.json();
    const transformedCollections = smart_collections.map((collection: any) => ({
      id: collection.id,
      title: collection.title,
      handle: collection.handle,
    }))

    return transformedCollections;
  } catch (error) {
    console.log("Error fetching collections:", error);
    return []
  }

}

const getCollectionsProducts = async (id: string) => {
  try {
    const response = await fetch(shopifyUrls.collections.products(id), {
      headers: new Headers(
        {
          'X-Shopify-Access-Token': env.SHOPIFY_TOKEN,
        }
      )
    })

    const data = await response.json();

    return data.products
  } catch (error) {
    console.log("Error fetching collection products:", error);
    return { products: [] }
  }
}

export { getCollections, getCollectionsProducts };