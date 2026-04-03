import offer from "./Assests/image/offer2.jpg"
import './App.css';
import { useState, useEffect } from 'react';
import athletic1 from "./Assests/image/athletic-header1.jpg"
import Nav from './Nav';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SellerSwiper from './Components/bestSellerSwiper';
import top from "./Assests/image/athletic-top.jpg"
import legging from "./Assests/image/athletic-leegings.jpg"
import kit from "./Assests/image/kit13.jpg"
import shoe from "./Assests/image/shoe4.jpg"
import kit1 from "./Assests/image/kit1.jpg"
import look1 from "./Assests/image/look1.jpg"
import look2 from "./Assests/image/look2.jpg"
import look3 from "./Assests/image/look3.jpg"
import Testimonial from "./Components/testimonial";
import NewRelease from "./Components/newReleases";
import Accordion from "./Components/FAQ";
import Subscribe from "./Components/Subscribe";
import Footer from "./Components/Footer";
import { useStoreContext } from "./ShopComponent/context/StoreContext";
import { Product } from "./ShopComponent/types/product";
import CartDrawer from "./ShopComponent/CartDrawer";
import Login from "./Components/Login";

function App() {
  const [home, setHome] = useState<boolean>(true);
  const { cart, wishlist, removeFromCart, subtotal, updateQuantity, clearCart } = useStoreContext();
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
        };

    const toggleOpen = () => {
        setMenu(true)
    }

    const toggleClose = () => {
        setMenu(false)
    }
   

  return (
    <div className="App">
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
                <li onClick={() => setHome(true)} className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 ${home ? "bg-neutral-800" : ""}`}>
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
      <div className='grid sm:grid-cols-2 min-h-[600px] md:min-h-screen'>
        {/* Left Content Side */}
        <motion.div 
          initial={{x: -100, opacity: 0}}
          animate={{x: 0, opacity: 1}}
          transition={{delay: 0.3, duration: 0.8}}
          className='absolute sm:relative z-10 sm:z-auto sm:bg-gradient-to-r sm:from-neutral-50 to-neutral-100 w-full h-full px-6 md:px-10 lg:px-16 flex place-items-center'
        >
          <div className='space-y-6 w-full py-12 md:py-0'>
            <h1 className='text-6xl max-[425px]:text-5xl sm:text-6xl text-shadow-neutral-400 text-shadow-lg/30 md:text-6xl lg:text-7xl max-w-sm md:max-w-full text-neutral-200 sm:text-neutral-900 font-serif font-medium text-start'>Crafted to seamlessly blend <span className='heading'>fashion</span> with <span className='heading'>fashion</span></h1>

           
            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.7, duration: 0.8}}
              className="mt-10"
            >
              <Link to="/shop">
                <motion.button
                  whileHover={{scale: 1.05, y: -2}}
                  whileTap={{scale: 0.95}}
                  className='uppercase bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-lg py-3 px-8 font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 tracking-wider'
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354l-6-6z"/>
                  </svg>
                  Shop New Arrivals
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Background Image Side */}
        <div className='relative h-[600px] sm:h-auto w-full overflow-hidden'>
          <div 
            className='absolute inset-0 w-full h-full bg-cover bg-top brightness-50 sm:brightness-100 transition-all duration-500'
            style={{backgroundImage: `url(${athletic1})`}}
          >
            <div className='absolute inset-0 bg-gradient-to-r from-neutral-900/40 to-transparent sm:bg-none'></div>
          </div>
        </div>
      </div>
      <motion.div
        className='bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-800 text-neutral-100 whitespace-nowrap overflow-hidden w-full py-3 uppercase font-semibold text-xs md:text-sm border-y border-neutral-800'
      >
        <motion.div
          animate={{x: ["0%", "-50%"]}}
          transition={{repeat: Infinity, duration: 15, ease: "linear"}}
          className='flex whitespace-nowrap place-items-center gap-6'
        >
          {[1,2,3,4,5,6].map((item) => (
            <div key={item} className='flex items-center gap-6'>
              <span className='px-4 tracking-widest'>🚚 Free Shipping on $150+</span>
              <span className='w-1 h-1 bg-neutral-500 rounded-full'></span>
            </div>
          ))}
        </motion.div>
      </motion.div>
      <motion.div
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}
        viewport={{once: true}}
        className='px-6 md:px-10 lg:px-20 py-16 bg-gradient-to-b from-neutral-50 to-neutral-100'
      >
        <motion.div
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          transition={{duration: 0.6}}
          viewport={{once: true}}
          className='mb-12'
        >
          <h1 className='text-4xl md:text-5xl font-medium text-neutral-900 mb-3 text-shadow-neutral-400 text-shadow-lg/20 text-start'>Essential Collections</h1>
          <p className='text-neutral-600 text-lg max-w-xl text-start font-medium'>Explore our core categories designed for every athlete and lifestyle.</p>
        </motion.div>

        <div className='grid md:grid-cols-4 max-[425px]:grid-cols-1 max-[640px]:grid-cols-2 sm:grid-cols-2 gap-4 md:gap-6'>
          {[
            { img: top, label: 'Tops', delay: 0.1 },
            { img: legging, label: 'Leggings', delay: 0.2 },
            { img: kit, label: 'Kits', delay: 0.3 },
            { img: shoe, label: 'Shoes', delay: 0.4 },
          ].map((item, idx) => (
            <Link to="/shop" key={idx}>
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.6, delay: item.delay}}
                viewport={{once: true}}
                className='relative group overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-shadow cursor-pointer'
              >
                <motion.img 
                  src={item.img} 
                  alt={item.label}
                  whileHover={{scale: 1.1}}
                  transition={{duration: 0.4}}
                  className='w-full h-64 md:h-72 object-cover brightness-70 group-hover:brightness-100 transition-brightness duration-400 rounded-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/40 to-transparent flex items-end rounded-lg'>
                  <div className='w-full p-6'>
                    <h3 className='text-2xl md:text-3xl font-bold text-white uppercase font-semibold'>{item.label}</h3>
                    <motion.p
                      initial={{opacity: 0}}
                      whileInView={{opacity: 1}}
                      transition={{delay: item.delay + 0.2}}
                      viewport={{once: true}}
                      className='text-neutral-300 text-sm mt-2'
                    >
                      Shop collection →
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}
        viewport={{once: true}}
        className='px-6 md:px-10 lg:px-20 py-16 bg-gradient-to-r from-neutral-900 to-neutral-800'
      >
        <div className='flex items-center justify-between mb-12'>
          <motion.div
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{duration: 0.6}}
            viewport={{once: true}}
          >
            <h1 className='text-4xl md:text-5xl font-medium text-white mb-2 text-shadow-neutral-400 text-shadow-lg/20 text-start'>This Season's Best Sellers</h1>
            <p className='text-neutral-400 text-lg text-start font-medium'>Trending styles loved by our community</p>
          </motion.div>
          <Link to="/shop" className='hidden md:block'>
            <motion.button
              whileHover={{scale: 1.05, x: 5}}
              whileTap={{scale: 0.95}}
              className='px-6 py-3 bg-gradient-to-r from-emerald-700 to-teal-700 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow uppercase text-sm tracking-wide'
            >
              View All
            </motion.button>
          </Link>
        </div>
        <SellerSwiper />
        <Link to="/shop" className='md:hidden block mt-6'>
          <motion.button
            whileHover={{scale: 1.05}}
            whileTap={{scale: 0.95}}
            className='w-full py-3 bg-gradient-to-r from-emerald-700 to-teal-700 text-white font-semibold rounded-lg uppercase text-sm tracking-wide'
          >
            View All Best Sellers
          </motion.button>
        </Link>
      </motion.div>
      <motion.div
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}
        viewport={{once: true}}
        className='px-6 md:px-10 lg:px-20 py-16 bg-gradient-to-b from-neutral-100 to-neutral-50'
      >
        <div className='flex items-center justify-between mb-12'>
          <motion.div
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{duration: 0.6}}
            viewport={{once: true}}
          >
            <h1 className='text-4xl md:text-5xl font-medium text-neutral-900 mb-2 text-shadow-neutral-400 text-shadow-lg/20 text-start'>New Releases</h1>
            <p className='text-neutral-600 text-lg text-start font-medium'>Fresh styles just dropped</p>
          </motion.div>
          <Link to="/shop" className='hidden md:block'>
            <motion.button
              whileHover={{scale: 1.05, x: 5}}
              whileTap={{scale: 0.95}}
              className='px-6 py-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow uppercase text-sm tracking-wide'
            >
              View All
            </motion.button>
          </Link>
        </div>
        <NewRelease />
        <Link to="/shop" className='md:hidden block mt-6'>
          <motion.button
            whileHover={{scale: 1.05}}
            whileTap={{scale: 0.95}}
            className='w-full py-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold rounded-lg uppercase text-sm tracking-wide'
          >
            View All Releases
          </motion.button>
        </Link>
      </motion.div>
      <motion.div
        className='bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-800 text-neutral-100 whitespace-nowrap overflow-hidden w-full py-3 uppercase font-semibold text-xs md:text-sm border-y border-neutral-800'
      >
        <motion.div
          animate={{x: ["0%", "-50%"]}}
          transition={{repeat: Infinity, duration: 15, ease: "linear"}}
          className='flex whitespace-nowrap place-items-center gap-6'
        >
          {[1,2,3,4,5,6].map((item) => (
            <div key={item} className='flex items-center gap-6'>
              <span className='px-4 tracking-widest'>⭐ Premium Quality Guaranteed</span>
              <span className='w-1 h-1 bg-neutral-500 rounded-full'></span>
            </div>
          ))}
        </motion.div>
      </motion.div>
      <motion.div className='grid md:grid-cols-2 place-items-center bg-neutral-100'>
        <motion.div
          initial={{opacity:0, y: 50}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.6}}
          viewport={{once: true}}
          className='w-full'>
          <img src={kit1} alt='kit' className='w-full max-[640px]:h-[400px] sm:h-[600px] '/>
        </motion.div>
        <motion.div
          initial={{opacity:0, y: 80}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.6}}
          viewport={{once: true}}
          className=' py-10 '>
          <h1 className='font-medium sm:px-6 px-6 text-3xl text-shadow-neutral-400 text-shadow-lg/20 capitalize text-start '>shop the look.</h1>
          <div className='grid px-6 sm:px-6 max-[425px]:grid-cols-1 max-[500px]:grid-cols-2 max-[640px]:grid-cols-3 sm:grid-cols-3 md:grid-cols-2 place-items-center lg:grid-cols-3 mt-6 gap-2 sm:gap-4 sm:gap-2'>
            <div className='grid gap-3 w-full sm:w-auto'>
              <div className='h-[300px]'>
                <img src={look1} alt='look1' className='rounded w-full h-full'/>
              </div>
              <div className='flex gap-2 px-2'>
                <p className='font-medium text-sm grow-1 capitalize text-start'>scuba jacket</p>
                <p className='font-medium text-sm'>$118</p>
              </div>
              <button className='bg-neutral-900 uppercase rounded py-2 px-4 text-neutral-100 font-medium text-sm'>add to cart</button>
            </div>
            <div className='grid gap-3 w-full sm:w-auto'>
              <div className='h-[300px]'>
                <img src={look2} alt='look1' className='rounded w-full h-full'/>
              </div>
              <div className='flex gap-2 px-2'>
                <p className='font-medium text-sm grow-1 capitalize text-start'>curve top</p>
                <p className='font-medium text-sm'>$58</p>
              </div>
              <button className='bg-neutral-900 uppercase rounded py-2 px-4 text-neutral-100 font-medium text-sm'>add to cart</button>
            </div>
            <div className=' max-[425px]:grid max-[500px]:hidden md:hidden grid lg:grid gap-3 w-full sm:w-auto'>
              <div className='h-[300px]'>
                <img src={look3} alt='look1' className='rounded w-full h-full'/>
              </div>
              <div className='flex gap-2 px-2'>
                <p className='font-medium text-sm grow-1 capitalize text-start'>curve pant</p>
                <p className='font-medium text-sm'>$108</p>
              </div>
              <button className='bg-neutral-900 uppercase rounded py-2 px-4 w-full text-neutral-100 font-medium text-sm'>add to cart</button>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <div className='grid gap-5 md:gap-0 md:grid-cols-2 place-items-center bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900'>
        {/* Content Section */}
        <motion.div 
          initial={{opacity:0, x: -50}}
          whileInView={{opacity:1, x:0}}
          transition={{duration:0.6}}
          viewport={{once: true}}
          className="grid justify-start order-last md:order-first items-start gap-6 text-start px-6 md:px-10 lg:px-16 py-12 md:py-0"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-medium text-white mb-2 text-shadow-neutral-400 text-shadow-lg/20 text-start">What We Stand For</h1>
            <div className='h-1 w-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded'></div>
          </div>

          <p className="text-neutral-300 text-lg font-medium leading-relaxed text-start">
            We stand for <span className='text-white font-semibold'>performance</span>, innovation, and confidence. Our activewear is designed to combine style and functionality, helping you move freely and comfortably throughout your day.
          </p>

          <p className="text-neutral-300 text-lg font-medium leading-relaxed text-start">
            From intense workouts to everyday activities, we believe great apparel should empower you to push limits, stay active, and look your best.
          </p>

          <div className='grid grid-cols-2 gap-4 py-6'>
            {[
              { icon: '🚀', title: 'Innovation', desc: 'Cutting-edge design' },
              { icon: '⭐', title: 'Quality', desc: 'Premium materials' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                transition={{delay: 0.2 + idx * 0.1, duration: 0.6}}
                viewport={{once: true}}
                className='bg-neutral-800/50 backdrop-blur p-4 rounded-lg border border-neutral-700'
              >
                <div className='text-3xl mb-2'>{item.icon}</div>
                <h3 className='text-white font-semibold text-sm'>{item.title}</h3>
                <p className='text-neutral-400 text-xs'>{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            whileHover={{scale:1.05, y: -2}}
            whileTap={{scale:0.95}}
          >
            <Link to="/shop">
              <motion.button
                className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:shadow-lg transition-shadow inline-flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1"/>
                </svg>
                Explore Collection
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{opacity:0, x: 50}}
          whileInView={{opacity:1, x:0}}
          transition={{duration:0.6}}
          viewport={{once: true}}
          className='w-full order-first md:order-last'
        >
          <img src={offer} alt='our values' className='w-full max-[640px]:h-[400px] md:h-[700px] object-cover'/>
        </motion.div>
      </div>
      <div>
        <Testimonial />
      </div>
      <div className="bg-gradient-to-b from-neutral-100 to-neutral-50 py-16 px-6 md:px-10 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.6}}
            viewport={{once: true}}
            className='mb-12 grid place-items-center'
          >
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-3">Frequently Asked Questions</h1>
            <p className="text-neutral-600 text-center text-md font-medium">Find answers to common questions about our products, policies, and services. Can't find what you're looking for? Contact us.</p>
            <div className='h-1 w-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded mt-6'></div>
          </motion.div>
          <motion.div
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{delay: 0.2, duration: 0.6}}
            viewport={{once: true}}
          >
            <Accordion />
          </motion.div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-400 py-12 px-6 md:px-10 lg:px-20">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          viewport={{once: true}}
        >
          <Subscribe />
        </motion.div>
      </div>
      <div>
        <Footer />
      </div>
      </div>
      
    </div>
  );
}

export default App;
