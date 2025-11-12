"use client"

import { useShoppingCart } from "app/hooks/useShoppingCart"

const ShoppingCount = () => {
  const { cart } = useShoppingCart()
  const countItem = cart.length

  return (
    <>
      {countItem > 0 && (
        <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-medium rounded-full h-4 w-4 flex items-center justify-center">
          {countItem}
        </span>
      )}</>
  )
}

export default ShoppingCount;