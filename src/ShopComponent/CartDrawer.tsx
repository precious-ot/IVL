import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "./types/product";
import { Link } from "react-router-dom";

type cartProp = {
  cart: CartItem[];
  open: boolean;
  onClose: () => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, qty: number) => void
  clearCart: () => void
  subtotal: number
}
export default function CartDrawer ({cart, open, onClose, removeFromCart, updateQuantity, subtotal, clearCart }: cartProp){
  
  return(
    <motion.div
        initial={{opacity: 0, x: 400}}
        animate={{opacity: open ? 1 : 0, x: open ? 0 : 400}}
        exit={{opacity: 0, x: 400}}
        transition={{duration: 0.35, ease: "easeInOut"}}
        className={`fixed top-0 right-0 z-80 h-screen w-full max-w-md bg-gradient-to-b from-neutral-50 to-white shadow-2xl overflow-hidden flex flex-col ${open ? '' : 'pointer-events-none'}`}>
      
      {/* Header */}
      <motion.div
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.4}}
        className="bg-gradient-to-r from-neutral-900 to-neutral-800 px-6 py-6 flex justify-between items-center sticky top-0 z-10 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white">Shopping Cart</h2>
          <p className="text-neutral-400 text-sm mt-1">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>
        <motion.button
          onClick={onClose}
          whileHover={{scale: 1.1, rotate: 90}}
          whileTap={{scale: 0.95}}
          className="text-white hover:text-neutral-300 transition-colors p-2 rounded-lg bg-neutral-700 hover:bg-neutral-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Cart Items Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {cart.length === 0 ? (
            <motion.div
              key="empty"
              initial={{opacity: 0, scale: 0.9}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.9}}
              transition={{duration: 0.4}}
              className="flex flex-col items-center justify-center h-full text-center py-16">
              <motion.div
                animate={{y: [0, -10, 0]}}
                transition={{duration: 2, repeat: Infinity}}
                className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="#d4d4d8" className="bi bi-bag" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2z" />
                </svg>
              </motion.div>
              <h3 className="text-xl font-bold text-neutral-800 mb-2">Your cart is empty</h3>
              <p className="text-neutral-600 mb-6">Start shopping to add items to your cart</p>
              <motion.button
                onClick={onClose}
                whileHover={{scale: 1.05}}
                whileTap={{scale: 0.95}}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all">
                Continue Shopping
              </motion.button>
            </motion.div>
          ) : (
            <motion.ul className="space-y-3">
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{opacity: 0, x: 100}}
                    animate={{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: 100}}
                    transition={{duration: 0.3, delay: idx * 0.05}}
                    className="bg-white border-2 border-neutral-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-lg transition-all">
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <motion.div
                        whileHover={{scale: 1.05}}
                        className="flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-lg object-cover shadow-md border border-neutral-200" />
                      </motion.div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-neutral-900 text-sm truncate">{item.name}</h4>
                        <p className="text-blue-600 font-semibold text-lg mt-1">${item.price}</p>
                        <p className="text-neutral-600 text-xs mt-1">Qty: <span className="font-bold text-neutral-900">{item.quantity}</span></p>
                      </div>

                      {/* Remove Button */}
                      <motion.button
                        onClick={() => removeFromCart(item.id)}
                        whileHover={{scale: 1.1}}
                        whileTap={{scale: 0.9}}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                          <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 1a.5.5 0 0 0-.5.5v1h11v-1a.5.5 0 0 0-.5-.5h-3V1a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v1z" />
                        </svg>
                      </motion.button>
                    </div>

                    {/* Quantity Controls */}
                    <motion.div
                      initial={{opacity: 0}}
                      animate={{opacity: 1}}
                      transition={{delay: 0.1}}
                      className="flex items-center gap-2 mt-3 bg-neutral-100 rounded-lg p-2 w-fit">
                      <motion.button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        whileHover={{scale: 1.1}}
                        whileTap={{scale: 0.9}}
                        className="text-neutral-600 hover:text-neutral-900 hover:bg-white p-1 rounded transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                        </svg>
                      </motion.button>
                      <span className="text-neutral-900 font-bold text-center min-w-6">{item.quantity}</span>
                      <motion.button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        whileHover={{scale: 1.1}}
                        whileTap={{scale: 0.9}}
                        className="text-neutral-600 hover:text-neutral-900 hover:bg-white p-1 rounded transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </motion.button>
                    </motion.div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Footer with Summary and Actions */}
      {cart.length > 0 && (
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.4, delay: 0.2}}
          className="border-t-2 border-neutral-200 bg-white px-6 py-6 sticky bottom-0 space-y-4 shadow-lg">
          
          {/* Subtotal */}
          <div className="bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 font-medium">Subtotal</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">${subtotal}</span>
            </div>
            <p className="text-xs text-neutral-500 mt-2">Shipping & taxes calculated at checkout</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={clearCart}
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              className="bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 font-bold py-2 px-4 rounded-lg transition-all border border-red-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear
            </motion.button>

            <motion.button
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              className="bg-gradient-to-r from-neutral-900 to-neutral-800 hover:from-neutral-800 hover:to-neutral-700 text-white font-bold py-2 px-4 rounded-lg transition-all shadow-lg">
              <Link to="/checkout" className="flex items-center justify-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Checkout
              </Link>
            </motion.button>
          </div>

          {/* Trust Badge */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.3}}
            className="flex items-center justify-center gap-2 pt-2 border-t border-neutral-200">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#16a34a" className="bi bi-shield-check" viewBox="0 0 16 16">
              <path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.856C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.784a.361.361 0 0 1 .266.334c.264 2.289.645 4.826.605 6.437l-.003.092a.36.36 0 0 1-.122.236 12.93 12.93 0 0 1-.868 1.355 11.738 11.738 0 0 1-2.15 2.008c-.711.635-1.15.584-1.335.584h-.548c-.178 0-.462.148-1.335-.584A11.738 11.738 0 0 1 3.636 10.4a12.88 12.88 0 0 1-.868-1.355.36.36 0 0 1-.122-.236l-.003-.092c-.04-1.611.341-4.148.605-6.437a.361.361 0 0 1 .266-.334c.658-.129 1.777-.484 2.887-.784z" />
              <path d="m10.854 7.146-3.5 3.5a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7 9.793l3.146-3.147a.5.5 0 0 1 .708.708z" />
            </svg>
            <span className="text-xs font-semibold text-green-700">Secure checkout with SSL</span>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}