import { useContext } from 'react';
import { motion } from 'framer-motion';
import { CartContext } from '../../context/CartContext';
import { TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 border-b last:border-0"
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-lg shadow-md"
        loading="lazy"
      />
      
      <div className="flex-1">
        <h4 className="font-semibold text-lg hover:text-primary transition-colors">
          {item.name}
        </h4>
        <p className="text-sm text-gray-500">{item.category}</p>
        <p className="text-lg font-bold gradient-text mt-1">
          ${(item.price * item.quantity).toLocaleString()}
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1 shadow-inner">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
            aria-label="Decrease quantity"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-medium">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
            aria-label="Increase quantity"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
        
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
          aria-label="Remove item"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default CartItem;