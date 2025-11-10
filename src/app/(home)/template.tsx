"use client"
import { Description } from "app/components/home/Description"
import { Hero } from "app/components/home/Hero"

interface HomeLayoutProps {
  children: React.ReactNode;
}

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