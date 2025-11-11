import { MainProducts } from "app/components/home/MainProducts"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "My E-commerce Store",
  description: "Welcome to My E-commerce Store. Discover our wide range of products and enjoy great deals.",
  keywords: ["e-commerce", "online store", "shopping", "deals", "products"],
}

const Home = () => {

  return (
    <main>
       <MainProducts />
    </main>
  )
}

export default Home