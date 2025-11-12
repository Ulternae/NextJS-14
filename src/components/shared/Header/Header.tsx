import Link from "next/link";
import  ShoppingCart  from "../ShoppingCart";
import { validateAccessToken } from "app/utils/auth/validateAccessToken";
import dynamic from "next/dynamic";

const NoSSRShoppingCart = dynamic(() => import("../ShoppingCart"), { ssr: false });

const Header = async () => {
  const customer = await validateAccessToken()

  console.log({ customer });

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <ul className="flex items-center space-x-8">
            <li>
              <Link href="/" className="text-gray-900 hover:text-gray-600 font-medium transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/store" className="text-gray-900 hover:text-gray-600 font-medium transition-colors">
                Store
              </Link>
            </li>
            <li>
              <Link href="/test" className="text-gray-900 hover:text-gray-600 font-medium transition-colors">
                Test
              </Link>
            </li>
          </ul>
          
          <div className="flex items-center space-x-4">
            {customer?.firstName ? (
              <p className="text-gray-700 font-medium">Welcome {customer.firstName}</p>
            ) : (
              <Link href="/login" className="text-gray-900 hover:text-gray-600 font-medium transition-colors">
                Login
              </Link>
            )}
            <NoSSRShoppingCart  />
          </div>
        </div>
      </nav>
    </header>
  )
}

export { Header };