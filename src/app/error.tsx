"use client"

import Image from "next/image";
import { ErrorPageProps } from "../../types";


const GlobalError = ({ reset }: ErrorPageProps) => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-red-600 mb-4">Something went wrong!</h1>
      <Image
        src="/images/error.png"
        alt="Error"
        width={300}
        height={300}
      />
      <p className="text-gray-700 mb-6">F en el chat</p>
      <button onClick={reset}>Retry</button>
    </main>
  )
}

export default GlobalError;