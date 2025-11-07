import Image from "next/image";

const getProducts = async () => {
  try {
    const res = await fetch(`${process.env.SHOPIFY_HOSTNAME}/admin/api/2025-10/products.json`, {
      headers: new Headers(
        {
          'X-Shopify-Access-Token': process.env.SHOPIFY_API_KEY || "",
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

const MainProducts = async () => {
  const products = await getProducts();
  console.log(products);
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Headphones",
      price: "$199.99",
      image: "/api/placeholder/300/300",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Comfortable Sneakers",
      price: "$89.99",
      image: "/api/placeholder/300/300",
      category: "Footwear"
    },
    {
      id: 3,
      name: "Classic Watch",
      price: "$299.99",
      image: "/api/placeholder/300/300",
      category: "Accessories"
    },
    {
      id: 4,
      name: "Wireless Speaker",
      price: "$149.99",
      image: "/api/placeholder/300/300",
      category: "Electronics"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of top-quality products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product) => {
            return (
              <div key={product.id} className="rounded-lg shadow px-4 py-8 flex flex-col gap-2">
                <p className="text-xs text-end text-gray-800">{product.title}</p>
                <Image src={product.images[0].src} width={300} height={300} alt={product.title} />
              </div>
            )
          })}
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4"
            >
              <div className="aspect-square bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-sm">Image placeholder</span>
              </div>
              <div className="space-y-2">
                <span className="text-xs text-blue-600 font-medium">
                  {product.category}
                </span>
                <h3 className="font-semibold text-gray-800 text-lg">
                  {product.name}
                </h3>
                <p className="text-xl font-bold text-blue-600">
                  {product.price}
                </p>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors mt-3">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gray-800 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-700 transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}

export { MainProducts };