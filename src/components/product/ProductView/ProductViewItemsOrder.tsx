"use client";
import { SyntheticEvent, useState } from "react";
import { FaCartShopping } from 'react-icons/fa6';
import styles from "./ProductViewItemsOrder.module.sass";
import { useShoppingCart } from "app/hooks/useShoppingCart";


interface ProductViewItemsOrderProps {
  product: ProductType,
}

export const ProductViewItemsOrder = ({ product }: ProductViewItemsOrderProps) => {
  const maxQuantity = product.quantity;

  const [counter, setCounter] = useState(1);
  const { addToCart } = useShoppingCart()

  const handleAddToCart = (event: SyntheticEvent) => {
    event.preventDefault();
    const id = crypto.randomUUID();

    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: counter,
      image: product.image,
      merchandiseId: id,
    })
  }

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    handleAddToCart(event);
  };

  const handleSubtract = (event: SyntheticEvent) => {
    event.preventDefault();
    if (counter === 1) return;
    setCounter(counter - 1);
  }

  const handleAdd = (event: SyntheticEvent) => {
    event.preventDefault();
    if (counter === maxQuantity) return;
    setCounter(counter + 1);
  }

  return (
    <div className={styles.ProductViewItemsOrder}>
      <div className={styles.ProductViewItemsOrder__itemsCount}>
        <button onClick={handleSubtract}>-</button>
        <p>{counter}</p>
        <button onClick={handleAdd}>+</button>
      </div>
      <form
        onSubmit={handleSubmit}
        className={styles.ProductViewItemsOrder__form}
      >
        <button
          className={styles.ProductViewItemsOrder__submit}
          type="submit"
          
        >
          <FaCartShopping />
          <span>Add to cart</span>
        </button>
      </form>
    </div>
  )
};