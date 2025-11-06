import Link from "next/link";

const Header = () => {
  return (
    <header>
      <nav className="w-full h-16 bg-gray-800 text-white flex items-center justify-center">
        <ul className="flex space-x-4">
          <Link href="/">
            <li>Home</li>

          </Link>
          <Link href="/store">
            <li>Store</li>
          </Link>
        </ul>
      </nav>
    </header>
  )
}

export { Header };