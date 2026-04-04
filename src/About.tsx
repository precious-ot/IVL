import CartDrawer from "./ShopComponent/CartDrawer";
import { useState, useEffect } from "react";
import Login from "./Components/Login";
import Footer from "./Components/Footer";
import { Link } from "react-router-dom";
import { useStoreContext } from "./ShopComponent/context/StoreContext";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "./Nav";
import aboutImg from "./Assests/image/about-us2.jpg";

export default function About(){
    const { cart, wishlist, removeFromCart, subtotal, updateQuantity, clearCart } = useStoreContext();
         const [openCart, setOpenCart] = useState<boolean>(false);
         const [menu, setMenu] = useState<boolean>(false);
         const [login, setLogin] = useState<boolean>(false);
       const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
       const [showAlert, setShowAlert] = useState<boolean>(false);
       const [about, setAbout] = useState<boolean>(true);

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

    return(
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
         <li onClick={() => setAbout(true)} className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 ${about ? "bg-neutral-800" : ""}`}>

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
             <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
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
            <header className="border-b-1 sticky top-0 z-60 backdrop-blur-3xl boeder-neutral-900">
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
          <div className=" text-neutral-900" style={{backgroundImage: `url(${aboutImg})`, backgroundSize: "cover", backgroundPosition: "top", height: "70vh"}}>
            <div className="backdrop-brightness-80 grid place-items-center justify-center w-full h-full px-5">
            <div className="text-neutral-200 sm:max-w-2xl">
            <h1 className="text-md sm:text-xl font-bold text-center">About Us</h1>
            <h1 className="text-4xl sm:text-6xl font-bold text-center mt-4">Fueling Strength, Passion, and Ambition.</h1>
            </div>
            </div>
          </div>

          {/* Mission Section */}
          <section className="py-20 px-5 md:px-10 bg-gradient-to-b from-neutral-50 to-white">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                  Our Mission
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-neutral-400 to-neutral-600 mx-auto mb-6"></div>
                <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
                  We are committed to empowering individuals through quality fashion that celebrates confidence, 
                  creativity, and individuality. Every piece is designed to inspire you to express yourself and embrace your unique style.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  className="bg-white rounded-lg p-8 border border-neutral-200 transition-all"
                >
                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0066cc" className="bi bi-star-fill" viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.283.95l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">Quality First</h3>
                  <p className="text-neutral-600">
                    We meticulously select every piece to ensure superior craftsmanship and material quality 
                    that lasts.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  className="bg-white rounded-lg p-8 border border-neutral-200 transition-all"
                >
                  <div className="bg-gradient-to-br from-purple-100 to-purple-50 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#9333ea" className="bi bi-heart-fill" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M1.735 3.626L8 1l6.265 2.626A2.5 2.5 0 0 1 14.5 5.5c0 4.5-6.5 8.5-6.5 8.5s-6.5-4-6.5-8.5a2.5 2.5 0 0 1 1.235-2.126z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">Customer Centric</h3>
                  <p className="text-neutral-600">
                    Your satisfaction is at the heart of everything we do. We listen, adapt, and constantly 
                    improve your experience.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  className="bg-white rounded-lg p-8 border border-neutral-200 transition-all"
                >
                  <div className="bg-gradient-to-br from-green-100 to-green-50 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#16a34a" className="bi bi-leaf-fill" viewBox="0 0 16 16">
                      <path d="M12.596 5.396a1.5 1.5 0 0 0-2.065-2.065l-.493.492a.5.5 0 0 0 0 .707l.707.707-2.12 2.121a.5.5 0 0 0 0 .707l.707.707-2.828 2.829-1.44 1.44a1.5 1.5 0 1 0 2.122 2.122l1.44-1.44 2.828-2.829.707.707.707-.707 2.121-2.121.707.707.707-.707.492-.493zM2 2a2 2 0 1 1 2.828 2.828L2 6.656 2 2z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">Sustainability</h3>
                  <p className="text-neutral-600">
                    We're dedicated to ethical practices and sustainable fashion that's good for people and 
                    the planet.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-lg p-12 text-center text-white"
              >
                <h3 className="text-3xl font-bold mb-4">Join Our Community</h3>
                <p className="text-neutral-300 mb-8 max-w-2xl mx-auto">
                  Be part of a movement that celebrates style, confidence, and authenticity. Shop with us and discover 
                  fashion that transforms.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/shop'}
                  className="bg-white text-neutral-900 px-8 py-3 rounded-lg font-bold hover:bg-neutral-100 transition-colors"
                >
                  Explore Collection
                </motion.button>
              </motion.div>
            </div>
          </section>

          {/* Achievements Section */}
          <section className="py-20 px-5 md:px-10 bg-white">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                  Our Achievements
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-neutral-400 to-neutral-600 mx-auto"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text mb-3">
                    10K+
                  </div>
                  <p className="text-lg font-semibold text-neutral-800 mb-2">Happy Customers</p>
                  <p className="text-neutral-600">Trusted by fashion enthusiasts worldwide</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text mb-3">
                    50K+
                  </div>
                  <p className="text-lg font-semibold text-neutral-800 mb-2">Products Sold</p>
                  <p className="text-neutral-600">Quality pieces in closets everywhere</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-transparent bg-gradient-to-r from-green-600 to-green-400 bg-clip-text mb-3">
                    4.9/5
                  </div>
                  <p className="text-lg font-semibold text-neutral-800 mb-2">Average Rating</p>
                  <p className="text-neutral-600">Consistently praised for quality & service</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text mb-3">
                    100%
                  </div>
                  <p className="text-lg font-semibold text-neutral-800 mb-2">Satisfaction Guarantee</p>
                  <p className="text-neutral-600">Your happiness is our commitment</p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* History Section */}
          <section className="py-20 px-5 md:px-10 bg-gradient-to-b from-neutral-50 to-white">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                  Our Story
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-neutral-400 to-neutral-600 mx-auto"></div>
              </motion.div>

              <div className="relative">
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-600"></div>

                <div className="space-y-12">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="md:w-1/2 md:text-right md:pr-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2020 - The Beginning</h3>
                        <p className="text-neutral-600">
                          Founded with a vision to revolutionize women's fashion. Starting small with a curated collection of 50 pieces.
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                    <div className="md:w-1/2 md:pl-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2021 - First Milestone</h3>
                        <p className="text-neutral-600">
                          Launched our online store and reached 1,000 happy customers. Expanded collection to 500+ unique pieces.
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="md:w-1/2 md:text-right md:pr-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2022 - Rapid Growth</h3>
                        <p className="text-neutral-600">
                          Hit 5,000 customers and launched seasonal collections. Introduced sustainability initiatives and eco-friendly packaging.
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                    <div className="md:w-1/2 md:pl-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2023 - Community Building</h3>
                        <p className="text-neutral-600">
                          Reached 10,000 happy customers and launched our community loyalty program. Expanded to mobile app.
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="md:w-1/2 md:text-right md:pr-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2024 - Today & Beyond</h3>
                        <p className="text-neutral-600">
                          Celebrating continued growth with 50,000+ products sold. Committed to innovation and expanding our fashion empire.
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                    <div className="md:w-1/2 md:pl-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2025 - Global Expansion</h3>
                        <p className="text-neutral-600">
                          Launched international shipping to 50+ countries. Opened partnerships with boutiques worldwide and reached 100,000+ customers globally.
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="md:w-1/2 md:text-right md:pr-12">
                      <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">2026 - Innovation & AI</h3>
                        <p className="text-neutral-600">
                          Introduced AI-powered personal styling recommendations and virtual try-on experience. Launched flagship store and expanded team to 50+ members.
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    viewport={{ once: true }}
                    className="md:flex md:items-center"
                  >
                    <div className="hidden md:flex md:w-0 justify-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                    <div className="md:w-1/2 md:pl-12">
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-300 shadow-md">
                        <h3 className="text-xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mb-2">Our Vision</h3>
                        <p className="text-neutral-700 font-semibold mb-3">
                          Building the world's most trusted sustainable fashion platform
                        </p>
                        <ul className="space-y-2 text-neutral-600 text-sm">
                          <li>💫 Launch exclusive designer collaborations</li>
                          <li>🌱 Achieve 100% carbon neutral operations</li>
                          <li>🤝 Support 1000+ artisans globally</li>
                          <li>🏆 Become industry leader in ethical fashion</li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Impact Section */}
          <section className="py-20 px-5 md:px-10 bg-gradient-to-b from-white to-neutral-50">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                  Our Impact & Responsibility
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-neutral-400 to-neutral-600 mx-auto mb-6"></div>
                <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
                  We believe fashion should be a force for good. Here's how we're making a difference.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-8 border border-green-200"
                >
                  <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" className="bi bi-recycle" viewBox="0 0 16 16">
                      <path d="M9.802 2.674h-.5a.5.5 0 0 0-.5.5v4.5h-7a.5.5 0 0 0-.354.854l7 7a.5.5 0 1 0 .708-.708L3.854 8h6.646a.5.5 0 0 0 .5-.5v-4.5a.5.5 0 0 0-.5-.5"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">Sustainable Practices</h3>
                  <p className="text-neutral-700 mb-4">
                    100% recyclable packaging materials. We partner with suppliers committed to ethical labor practices and reduced environmental impact.
                  </p>
                  <ul className="space-y-2 text-neutral-600 text-sm">
                    <li>✓ Eco-friendly shipping materials</li>
                    <li>✓ Carbon-neutral delivery options</li>
                    <li>✓ Sustainable fabric sourcing</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-8 border border-blue-200"
                >
                  <div className="bg-blue-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" className="bi bi-people-fill" viewBox="0 0 16 16">
                      <path d="M7 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8zm4-9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm1.007-2.679A3 3 0 0 0 13 8c0-.75-.372-1.465-.953-1.679A5.998 5.998 0 0 1 13 7c0 .552-.02 1.1-.06 1.621z"/>
                      <path d="M16 12.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">Community Support</h3>
                  <p className="text-neutral-700 mb-4">
                    We support local artisans and women-owned businesses. 5% of annual profits go to community development programs.
                  </p>
                  <ul className="space-y-2 text-neutral-600 text-sm">
                    <li>✓ Supporting 50+ artisans</li>
                    <li>✓ Women empowerment programs</li>
                    <li>✓ Local community projects</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8 border border-purple-200"
                >
                  <div className="bg-purple-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" className="bi bi-heart-fill" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M1.735 3.626L8 1l6.265 2.626A2.5 2.5 0 0 1 14.5 5.5c0 4.5-6.5 8.5-6.5 8.5s-6.5-4-6.5-8.5a2.5 2.5 0 0 1 1.235-2.126z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">Charity Partnerships</h3>
                  <p className="text-neutral-700 mb-4">
                    We donate surplus inventory to organizations supporting underprivileged communities and disaster relief efforts.
                  </p>
                  <ul className="space-y-2 text-neutral-600 text-sm">
                    <li>✓ Monthly charity contributions</li>
                    <li>✓ Disaster relief support</li>
                    <li>✓ Fashion education initiatives</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-8 border border-orange-200"
                >
                  <div className="bg-orange-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" className="bi bi-gift-fill" viewBox="0 0 16 16">
                      <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 14.5V7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A.968.968 0 0 1 3 2.506V2.5zm1 .5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zm3 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">Loyalty Rewards</h3>
                  <p className="text-neutral-700 mb-4">
                    Our rewards program gives back to customers while supporting sustainable practices and community initiatives.
                  </p>
                  <ul className="space-y-2 text-neutral-600 text-sm">
                    <li>✓ Earn points with every purchase</li>
                    <li>✓ Exclusive member benefits</li>
                    <li>✓ Reward redemption for good causes</li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
        <Footer />
        </div>
       </div>
    )
}