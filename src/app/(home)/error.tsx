"use client"

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

const Error = ({ error, reset }: ErrorProps) => {

  useEffect(() => {
    console.error("Error component caught an error:", error);
  }, [error]);

  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="text-2xl font-bold text-red-600">An error occurred while loading the products.</h1>

      <button onClick={reset} className="mt-4 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-400 transition-colors">
        Reload
      </button>
    </div>
  )
}

export default Error;