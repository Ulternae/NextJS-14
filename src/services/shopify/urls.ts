import { env } from "app/app/config/env";

const shopifyUrls = {
  products: {
    "all" : `${env.SHOPIFY_HOSTNAME}/admin/api/2025-10/products.json`
  }
}

export { shopifyUrls };