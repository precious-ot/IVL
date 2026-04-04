import { useStoreContext } from "./ShopComponent/context/StoreContext";
import ProductCard from "./ShopComponent/productCard";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import CartDrawer from "./ShopComponent/CartDrawer";
import Nav from "./Nav";
import Footer from "./Components/Footer";
import Login from "./Components/Login";

export default function Wishlist() {
  const {cart, wishlist, addToCart, toggleWishlist, removeFromCart, updateQuantity, subtotal, clearCart, clearWishlist } = useStoreContext();
  const [openCart, setOpenCart] = useState<boolean>(false);
  const [menu, setMenu] = useState<boolean>(false);
  const [login, setLogin] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
  const [showAlert, setShowAlert] = useState<boolean>(false);   
    
           useEffect(() => {
          if (!showAlert) return;
          const timer = setTimeout(() => setShowAlert(false), 2000);
          return () => clearTimeout(timer);
            }, [showAlert]);
        
         
           const handleLogin = () => {
             setLogin(true);
             setMenu(false);
           };
        
           const handleLoginClose = () => {
             setLogin(false);
           }; 
     
           const handleLogout = () => {
          setIsLoggedIn(false);
          localStorage.removeItem("isLoggedIn");
          setShowAlert(true);
          setMenu(false);
        };
  
      const toggleOpen = () => {
          setMenu(true)
      }
  
      const toggleClose = () => {
          setMenu(false)
      }

  return (
    <div>
      {login && (
                  <Login handleLoginClose={handleLoginClose} setLogin={setLogin} setAlert={setShowAlert} setIsLoggedIn={setIsLoggedIn}/>
                  )}
                {showAlert && (
                  <motion.div 
                  initial={{x: "100%"}}   
                 animate={{x: 0}}
                 transition={{duration: 0.8}}
                  className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded shadow-lg z-80 text-lg font-semibold transition-opacity duration-300">
                           {isLoggedIn ? "Welcome!" : "Logged out!"}
                           </motion.div>
                         )}
      <AnimatePresence>
                  {menu && (
                    <motion.div
                    initial = {{opacity: 0, x: 300}}
                    animate = {{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: "100%"}}
                    transition={{duration: 0.4}}
                     className='fixed top-0 right-0 h-screen z-80 bg-black text-neutral-200 py-10 w-70 md:w-80 rounded-s-lg'
                    >
                      <div className='text-start px-8 flex place-items-center'>
             <button onClick={toggleClose} className='grow-1'><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-x" viewBox="0 0 16 16">
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
             </svg></button>
              <div className="ms-5">
                {isLoggedIn ? (
                     <motion.button 
                     whileHover={{scale: 1.05}}
                     whileTap={{scale: 0.95}}
                      onClick={handleLogout} className="bg-neutral-700 font-bold px-4 py-2 rounded-full text-white">Log out</motion.button>
                   ) : (
                     <motion.button 
                     whileHover={{scale: 1.05}}
                     whileTap={{scale: 0.95}} onClick={handleLogin} className="bg-white font-bold px-4 py-2 rounded-full text-black">Log In</motion.button>
                   )}
            </div>
             </div>
                       <ul className='py-8'>
                            <li className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 `}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-house-door-fill" viewBox="0 0 16 16">
                              <path d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5"/>
                                  </svg>
                              <Link to="/">home</Link></li>
                            <li className="uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-basket-fill" viewBox="0 0 16 16">
                                <path d="M5.071 1.243a.5.5 0 0 1 .858.514L3.383 6h9.234L10.07 1.757a.5.5 0 1 1 .858-.514L13.783 6H15.5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 6h1.717zM3.5 10.5a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0zm2.5 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0z"/>
                               </svg>
                              <Link to="/shop">shop</Link></li>
                            <li className="uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-info-circle" viewBox="0 0 16 16">
                             <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                             <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
                             </svg>
                              <Link to="/about">about</Link></li>
                            <li className="uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-cart-check-fill" viewBox="0 0 16 16">
                              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1.646-7.646-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L8 8.293l2.646-2.647a.5.5 0 0 1 .708.708"/>
                                </svg>
                              <Link to="/checkout">checkout</Link></li>
                            <li className="uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-telephone-fill" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
                               </svg>
                              <Link to="/contact">contact</Link></li>
                        </ul>
                    </motion.div>
                  )}
              </AnimatePresence>
            <AnimatePresence>
            {openCart && (
                    <CartDrawer 
                    cart={cart}
                    open={openCart}
                    onClose={() => setOpenCart(false)}
                    removeFromCart={removeFromCart}
                    updateQuantity={updateQuantity}
                    clearCart={clearCart}
                    subtotal={subtotal}
                    />
                  )}
              </AnimatePresence>
    <div className={`${menu ? "blur-lg" : ""} ${openCart ? "blur-lg" : ""} ${login ? "blur-lg" : ""} transition-filter duration-300`}>
      <header className="sticky top-0 z-60 backdrop-blur-3xl py-2">
            <Nav 
            openCart={() => setOpenCart(true)}
            cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
             toggleOpen={toggleOpen}
            wishlistCount={wishlist.length}
            handleLogin={handleLogin}
            handleLogout={handleLogout}
            isLoggedIn={isLoggedIn}
            />
         </header>
        
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 py-12 md:py-16 px-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto text-center"
          >
            <div className="flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#f472b6" className="bi bi-heart-fill" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1.735 3.626L8 1l6.265 2.626A2.5 2.5 0 0 1 14.5 5.5c0 4.5-6.5 8.5-6.5 8.5s-6.5-4-6.5-8.5a2.5 2.5 0 0 1 1.235-2.126z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Your Wishlist</h1>
            <p className="text-neutral-300 text-lg">
              Your curated collection of favorite items. Save them now and get them later!
            </p>
          </motion.div>
        </div>

        {/* Wishlist Stats */}
        {wishlist.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-pink-50 to-rose-50 px-5 py-8"
          >
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600 mb-1">{wishlist.length}</div>
                  <p className="text-neutral-600 font-semibold">Items Saved</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-rose-600 mb-1">
                    ${(wishlist.reduce((sum, item) => sum + (item.price || 0), 0)).toFixed(2)}
                  </div>
                  <p className="text-neutral-600 font-semibold">Total Value</p>
                </div>
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-3xl font-bold text-pink-500 mb-1"
                  >
                    ✨
                  </motion.div>
                  <p className="text-neutral-600 font-semibold">Favorites</p>
                </div>
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/shop'}
                    className="text-3xl font-bold mb-1 cursor-pointer hover:scale-110 transition-transform"
                  >
                    🛍️
                  </motion.button>
                  <p className="text-neutral-600 font-semibold">Shop Now</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Content */}
        <div className="bg-gradient-to-b from-white to-neutral-50 min-h-screen">
          <AnimatePresence>
            {wishlist.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center justify-center py-24 px-5"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="mb-6"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="#d1d5db" className="bi bi-heart" viewBox="0 0 16 16">
                    <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143c.06.055.119.112.176.171a3.12 3.12 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15z" />
                  </svg>
                </motion.div>
                <h2 className="text-3xl font-bold text-neutral-800 mb-3 text-center">Your Wishlist is Empty</h2>
                <p className="text-neutral-600 text-lg mb-8 max-w-md text-center">
                  Start adding items to your wishlist and keep track of products you love!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/shop'}
                    className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white px-8 py-3 rounded-lg font-bold hover:from-neutral-800 hover:to-neutral-700 transition-all flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-bag-fill" viewBox="0 0 16 16">
                      <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-.003l-.003-1h-1.994l-.003 1h-.003a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h3V3.5A2.5 2.5 0 0 0 8 1zm5.927 7H2.073L.5 13c0 1.105.888 2 1.981 2h12.038c1.092 0 1.981-.895 1.981-2L13.927 8z" />
                    </svg>
                    Continue Shopping
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/'}
                    className="bg-neutral-200 text-neutral-800 px-8 py-3 rounded-lg font-bold hover:bg-neutral-300 transition-all"
                  >
                    Back Home
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Header with Clear Button */}
                <div className="px-5 py-8 md:py-12 max-w-6xl mx-auto flex items-center justify-between mb-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Wishlist Items</h2>
                    <p className="text-neutral-600 mt-1">
                      {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                    </p>
                  </motion.div>
                  <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearWishlist}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-all flex items-center gap-2 shadow-md"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                      <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 1a.5.5 0 0 0-.5.5v1h12v-1a.5.5 0 0 0-.5-.5h-11z" />
                    </svg>
                    Clear All
                  </motion.button>
                </div>

                {/* Products Grid */}
                <div className="px-5 pb-16 max-w-6xl mx-auto">
                  <ul className="grid min-[475px]:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    <AnimatePresence>
                      {wishlist.map((product, index) => (
                        <motion.li
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <ProductCard
                            product={product}
                            onAddToCart={addToCart}
                            onAddToWishlist={toggleWishlist}
                            isWishlist={wishlist.some(w => w.id === product.id)}
                          />
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>

                {/* CTA Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-12 px-5"
                >
                  <div className="max-w-6xl mx-auto text-center">
                    <h3 className="text-3xl font-bold mb-4">Ready to Complete Your Look?</h3>
                    <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
                      Add items from your wishlist to your cart and get ready to rock your new style!
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = '/checkout'}
                      className="bg-white text-pink-600 font-bold px-8 py-3 rounded-lg hover:bg-neutral-100 transition-all"
                    >
                      Go to Checkout
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Footer />
    </div>
    </div>
  );
}