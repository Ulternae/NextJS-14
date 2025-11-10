"use client"
import { Description } from "app/components/home/Description"
import { Hero } from "app/components/home/Hero"

interface HomeLayoutProps {
  children: React.ReactNode;
}

// Un layout se mantiene no se renderiza de nuevo osea 1 solo console.log
// Un template se renderiza cada vez que se navega a una ruta hija

const HomeLayout = ({ children }: HomeLayoutProps) => {
  console.log('Home Layout');
  return (
    <div>
      <Hero />
      <Description />
      {children}
    </div>
  )
}

export default HomeLayout