import { env } from "app/app/config/env";

const shopifyUrls = {
  products: {
    "all": `${env.SHOPIFY_HOSTNAME}/admin/api/2025-10/products.json`,
    mainProducts: `${env.SHOPIFY_HOSTNAME}/admin/api/2023-10/collections/317462806697/products.json`,
  },
  collections: {
    "all": `${env.SHOPIFY_HOSTNAME}/admin/api/2025-10/smart_collections.json`,
    products: (id: string) => `${env.SHOPIFY_HOSTNAME}/admin/api/2025-10/collections/${id}/products.json`
  }
}

export { shopifyUrls };