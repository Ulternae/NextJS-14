interface CategoryLayoutProps {
  children: React.ReactNode;
}

const CategoryLayout = ({ children }: CategoryLayoutProps) => {
  return (
    <div>
      <nav className="w-full h-16 bg-blue-800 text-white flex items-center justify-center">
        <ul className="flex space-x-4">
          <li>Category Home</li>
          <li>Category Products</li>
          <li>Category Deals</li>
        </ul>
      </nav>
      <div>
        {children}
      </div>
    </div>)
}

export default CategoryLayout