import { Description } from "app/components/home/Description"
import { Hero } from "app/components/home/Hero"
import { MainProducts } from "app/components/home/MainProducts"

const Home = () => {

  return (
    <main className="min-h-screen">
      <Hero />
      <MainProducts />
      <Description />
    </main>
  )
}

export default Home