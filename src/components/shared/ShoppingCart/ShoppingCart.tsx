"use client"

import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";

const ShoppingCart = () => {
  const [countItem, setCountItem] = useState(0)

  return (
    <button 
      onClick={() => setCountItem((prev) => prev + 1)}
      className="relative flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
    >
      {countItem > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {countItem}
        </span>
      )}
      <FaShoppingCart className="text-gray-700 hover:text-gray-900 text-lg" />
    </button>
  )
}

export { ShoppingCart };