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

export { getCollections };