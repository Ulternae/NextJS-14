import { getCollections } from "app/services/shopify/collections";
import Link from "next/link";

interface CategoryLayoutProps {
  children: React.ReactNode;
}

export const runtime = 'edge'; // IMPORTANT: Sirve en produccion, usa una version de V8

const CategoryLayout = async ({ children }: CategoryLayoutProps) => {
  const collections = await getCollections()

  return (
    <div>
      <nav className="w-full h-16 bg-blue-800 text-white flex items-center justify-center">
        {collections?.map((c: any) => (
          <Link key={c.id} href={"/store/" + c.handle}>
            {c.title}
          </Link>
        ))}
      </nav>
      <div>
        {children}
      </div>
    </div>)
}

export default CategoryLayout