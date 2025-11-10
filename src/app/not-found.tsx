import Image from "next/image";
import Link from "next/link";

const NotFound = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <Image src="/images/404.png" alt="Not Found" width={300} height={300} />
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="mt-4 text-lg">The page you are looking for does not exist.</p>
      <Link href={"/store"}>
        Go back to store
      </Link>
    </main>
  );
}

export default NotFound;