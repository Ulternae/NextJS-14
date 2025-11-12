"use client"

import { useShoppingCart } from "app/hooks/useShoppingCart";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { ShoppingCartItem } from "./ShoppingCartItem";

const ShoppingCart = () => {
  const { cart, removeFromCart } = useShoppingCart()
  const [isOpen, setIsOpen] = useState(false)
  const countItem = cart.length

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  const total = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const handlePurchase = () => {
    // Logic for purchase
    console.log("Proceeding to purchase...", cart)
  }

  return (
    <div className="relative">
      <div
        className="relative flex items-center justify-center p-2 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
        onClick={toggleDropdown}
      >
        {countItem > 0 && (
          <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-medium rounded-full h-4 w-4 flex items-center justify-center">
            {countItem}
          </span>
        )}
        <FaShoppingCart className="text-gray-600 text-lg" />
      </div>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[350px] bg-white border border-gray-100 rounded-md shadow-sm z-50">
          <div className="p-3">
            <h3 className="font-medium text-gray-900 mb-3 text-sm">Carrito</h3>
            {countItem === 0 ? (
              <p className="text-gray-400 text-sm">Carrito vacío</p>
            ) : (
              <>
                <div className="max-h-48 overflow-y-auto mb-3 space-y-2">
                  {cart.map((item) => (
                    <ShoppingCartItem
                      key={item.id}
                      item={item}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>
                <div className="border-t border-gray-50 pt-2 space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-gray-900">Total</p>
                    <p className="font-medium text-gray-900">${total.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={handlePurchase}
                    className="w-full bg-black text-white text-sm py-2 rounded-md hover:bg-gray-800 transition-colors"
                  >
                    Comprar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ShoppingCart