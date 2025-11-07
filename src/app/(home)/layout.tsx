
import { Description } from "app/components/home/Description"
import { Hero } from "app/components/home/Hero"

interface HomeLayoutProps {
  children: React.ReactNode;
}

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return (
    <div>
      <Hero />
      <Description />
      {children}
    </div>
  )
}

export default HomeLayout