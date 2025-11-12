import Image from "next/image";
import { TbTrash } from "react-icons/tb";

interface CartItem {
  id: string;
  merchandiseId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
}

interface ShoppingCartItemProps {
  item: CartItem;
  onRemove: (merchandiseId: string) => void;
}

const ShoppingCartItem = ({ item, onRemove }: ShoppingCartItemProps) => {
  return (
    <div className="flex gap-2 items-center py-1 group">
      <Image 
        className="rounded-lg" 
        src={item.image} 
        alt={item.title} 
        width={34} 
        height={34} 
      />
      <div className="flex-1 pr-2">
        <p className="text-sm text-gray-900 leading-tight">{item.title}</p>
        <p className="text-xs text-gray-400">x{item.quantity}</p>
      </div>
      <p className="text-sm font-medium text-gray-900">
        ${(item.price * item.quantity).toFixed(2)}
      </p>
      <button 
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={() => onRemove(item.merchandiseId)}
      >
        <TbTrash className="text-red-500" />
      </button>
    </div>
  );
};

export { ShoppingCartItem };
