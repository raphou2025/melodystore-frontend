// import { useContext } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { CartContext } from "../context/CartContext";
// import CartItem from "../components/cart/CartItem";
// import {
//   ShoppingCartIcon,
//   ArrowLeftIcon,
//   CheckCircleIcon,
//   ExclamationTriangleIcon,
// } from "@heroicons/react/24/outline";

// const Cart = () => {
//   const { cartItems, total, clearCart, itemCount } = useContext(CartContext);

//   // Empty Cart State
//   if (cartItems.length === 0) {
//     return (
//       <div className="min-h-[60vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center"
//         >
//           <div className="inline-block p-6 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
//             <ShoppingCartIcon className="h-24 w-24 text-gray-300 dark:text-gray-600" />
//           </div>
//           <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
//             Your Cart is <span className="gradient-text">Empty</span>
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-md mx-auto">
//             Start exploring our collection of premium instruments and find your
//             perfect sound.
//           </p>
//           <Link
//             to="/products"
//             className="btn-primary inline-flex items-center gap-2 group"
//           >
//             <ArrowLeftIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
//             Browse Instruments
//           </Link>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       {/* Page Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
//       >
//         <div>
//           <h2 className="text-3xl md:text-4xl font-display font-bold">
//             Your <span className="gradient-text">Cart</span>
//           </h2>
//           <p className="text-gray-500 mt-1">{itemCount} items in your cart</p>
//         </div>
//         <Link
//           to="/products"
//           className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
//         >
//           <ArrowLeftIcon className="h-5 w-5" />
//           Continue Shopping
//         </Link>
//       </motion.div>

//       {/* Cart Content */}
//       <div className="grid lg:grid-cols-3 gap-8">
//         {/* Cart Items */}
//         <div className="lg:col-span-2">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white rounded-2xl shadow-lg p-6"
//           >
//             <div className="hidden sm:grid grid-cols-12 text-sm font-medium text-gray-500 pb-3 border-b mb-2">
//               <div className="col-span-6">Product</div>
//               <div className="col-span-3 text-center">Quantity</div>
//               <div className="col-span-3 text-right">Total</div>
//             </div>

//             {cartItems.map((item, index) => (
//               <motion.div
//                 key={item.id}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: index * 0.05 }}
//               >
//                 <CartItem item={item} />
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Order Summary */}
//         <div className="lg:col-span-1">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
//           >
//             <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
//               <span>Order Summary</span>
//               <span className="text-sm bg-primary/10 text-primary px-2 py-0.5 rounded-full">
//                 {itemCount} items
//               </span>
//             </h3>

//             <div className="space-y-3 mb-6">
//               <div className="flex justify-between text-gray-600">
//                 <span>Subtotal</span>
//                 <span>${total.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between text-gray-600">
//                 <span>Shipping</span>
//                 <span className="text-green-500 font-medium">Free</span>
//               </div>
//               <div className="flex justify-between text-gray-600">
//                 <span>Tax</span>
//                 <span className="text-gray-500">Calculated at checkout</span>
//               </div>

//               <div className="border-t pt-3 mt-3">
//                 <div className="flex justify-between font-bold text-xl">
//                   <span>Total</span>
//                   <span className="gradient-text">
//                     ${total.toLocaleString()}
//                   </span>
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
//                   <CheckCircleIcon className="h-4 w-4 text-green-500" />
//                   Free shipping on all orders
//                 </p>
//               </div>
//             </div>

//             <button className="w-full btn-primary text-lg py-4 group">
//               <span className="flex items-center justify-center gap-2">
//                 Proceed to Checkout
//                 <ArrowLeftIcon className="h-5 w-5 rotate-180 group-hover:translate-x-1 transition-transform" />
//               </span>
//             </button>

//             <div className="mt-4 flex flex-col gap-2">
//               <button
//                 onClick={clearCart}
//                 className="w-full text-sm text-red-500 hover:text-red-600 transition-colors py-2 px-4 hover:bg-red-50 rounded-lg"
//               >
//                 Clear Cart
//               </button>
//               <div className="flex items-center justify-center gap-1 text-xs text-gray-400">
//                 <ExclamationTriangleIcon className="h-3 w-3" />
//                 <span>Items in cart are not reserved</span>
//               </div>
//             </div>

//             {/* Payment Methods */}
//             <div className="mt-6 pt-6 border-t">
//               <p className="text-xs text-gray-500 text-center mb-3">
//                 Secure payment methods
//               </p>
//               <div className="flex justify-center gap-3 text-2xl">
//                 <span>💳</span>
//                 <span>🅿️</span>
//                 <span>🏦</span>
//                 <span>📱</span>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Recommended Products Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.2 }}
//         className="mt-16 pt-8 border-t"
//       >
//         <h3 className="text-2xl font-display font-bold text-center mb-6">
//           You Might Also <span className="gradient-text">Like</span>
//         </h3>
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//           {[1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow"
//             >
//               <div className="w-full h-32 bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded mb-2 animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
//             </div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Cart;

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { orderAPI } from "../services/api";
import {
  HiOutlineShoppingCart,
  HiOutlineArrowLeft,
  HiOutlineTrash,
} from "react-icons/hi";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    total,
    itemCount,
    clearCart,
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [checkoutData, setCheckoutData] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    paymentMethod: "CASH_ON_DELIVERY",
  });

  const handleCheckoutClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setCheckoutOpen(true);
  };

  const handleCheckoutSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await orderAPI.create({
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          street: checkoutData.street,
          city: checkoutData.city,
          state: checkoutData.state,
          zip: checkoutData.zip,
          country: checkoutData.country,
        },
        paymentMethod: checkoutData.paymentMethod,
      });
      setOrderNumber(response.data.data.orderNumber);
      clearCart();
      setCheckoutOpen(false);
    } catch (error) {
      console.error("Checkout failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const updateCheckoutField = (field, value) => {
    setCheckoutData((current) => ({ ...current, [field]: value }));
  };

  if (orderNumber) {
    return (
      <div className="min-h-[60vh] max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="rounded-2xl bg-white p-10 shadow-lg dark:bg-dark-card">
          <h2 className="text-3xl font-display font-bold">
            Order placed successfully
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Your order number is <strong>{orderNumber}</strong>.
          </p>
          <Link
            to="/products"
            className="btn-primary mt-8 inline-flex items-center gap-2"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <HiOutlineShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Your Cart is <span className="gradient-text">Empty</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
            Start exploring our collection of premium instruments.
          </p>
          <Link
            to="/products"
            className="btn-primary inline-flex items-center gap-2"
          >
            <HiOutlineArrowLeft className="h-5 w-5" />
            Browse Instruments
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-8"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Your <span className="gradient-text">Cart</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            {itemCount} items in your cart
          </p>
        </div>
        <Link
          to="/products"
          className="text-primary hover:text-primary/80 transition-colors"
        >
          Continue Shopping →
        </Link>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 border-b last:border-0"
              >
                <img
                  src={item.images?.[0] || "https://via.placeholder.com/100"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500">{item.category?.name}</p>
                  <p className="text-lg font-bold gradient-text">
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-gray-100 dark:bg-dark-hover rounded-full px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                  >
                    <HiOutlineTrash className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 sticky top-24">
            <h3 className="text-xl font-semibold mb-6">Order Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="text-green-500 font-medium">Free</span>
              </div>

              <div className="border-t dark:border-gray-700 pt-3">
                <div className="flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span className="gradient-text">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Free shipping on all orders
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="w-full btn-primary text-lg py-4"
            >
              Proceed to Checkout
            </button>

            {checkoutOpen && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="mt-6 space-y-3 border-t pt-6 dark:border-gray-700"
              >
                <h4 className="font-semibold">Delivery details</h4>
                {[
                  ["street", "Street address"],
                  ["city", "City"],
                  ["state", "State / province"],
                  ["zip", "Postal code"],
                  ["country", "Country"],
                ].map(([field, label]) => (
                  <input
                    key={field}
                    required={["street", "city", "country"].includes(field)}
                    value={checkoutData[field]}
                    onChange={(event) =>
                      updateCheckoutField(field, event.target.value)
                    }
                    placeholder={label}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-dark-hover"
                  />
                ))}
                <select
                  value={checkoutData.paymentMethod}
                  onChange={(event) =>
                    updateCheckoutField("paymentMethod", event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-dark-hover"
                >
                  <option value="CASH_ON_DELIVERY">Cash on delivery</option>
                  <option value="BANK_TRANSFER">Bank transfer</option>
                </select>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary py-3 disabled:opacity-60"
                >
                  {submitting ? "Placing order..." : "Confirm order"}
                </button>
              </form>
            )}

            <button
              onClick={clearCart}
              className="w-full mt-2 text-sm text-red-500 hover:text-red-600 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
