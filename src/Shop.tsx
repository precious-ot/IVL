import React, { useState, useEffect } from 'react';
import { useStoreContext } from './ShopComponent/context/StoreContext';
import ProductCard from './ShopComponent/productCard';
import { products } from './data/product';
import shopimg3 from './Assests/image/shopimg3.jpg';
import Nav from './Nav';
import CartDrawer from './ShopComponent/CartDrawer';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import Footer from './Components/Footer';
import { Link } from 'react-router-dom';
import Login from './Components/Login';


export default function  Shop(){
  const [menu, setMenu] = useState<boolean>(false);
  const [shop, setShop] = useState<boolean>(false);
  const [category, setCategory] = useState<string>('');
  const [price, setPrice] = useState<'Low to High' | 'High to Low' | null>(null);
  const [filter, setFilter] = useState(false);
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

   useEffect(() => {
    setCategory('All');
  }, []);
  const [openCart, setOpenCart] = useState<boolean>(false);
  
      const toggleOpen = () => {
          setMenu(true)
      }
  
      const toggleClose = () => {
          setMenu(false)
      }
  const { cart, wishlist, addToCart, toggleWishlist, subtotal, removeFromCart, updateQuantity, clearCart } = useStoreContext();
  const [pages, setPages] = useState({
    all: 1,
    top: 1,
    legging: 1,
    kit: 1,
    shoe: 1,
    hoodie: 1,
    pants: 1
  });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };
  
  const perPage = 8;
  

  
  const renderSection = (category: string, page: number) => {
    let filtered = category === 'All' ? products : products.filter((product) => product.category === category);
    
    // Apply search filter
    filtered = filtered.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    //sort
    if (price === 'Low to High') {
     filtered.sort((a, b) => a.price - b.price);
    } else if (price === 'High to Low') {
     filtered.sort((a, b) => b.price - a.price);
    }
    const indexLast = page * perPage;
    const indexFirst = indexLast - perPage;
    const currentProducts = filtered.slice(indexFirst, indexLast);
    return currentProducts.map((product) => <ProductCard
      key={product.id}
      product={product}
      onAddToCart={addToCart}
      onAddToWishlist={toggleWishlist}
      isWishlist={wishlist.some(w => w.id === product.id)}
    />);
  };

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
                      <li className="uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" className="bi bi-house-door-fill" viewBox="0 0 16 16">
                        <path d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5"/>
                            </svg>
                        <Link to="/">home</Link></li>
                      <li onClick={() => setShop(true)} className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 ${shop ? "bg-neutral-800" : ""}`}>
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
      {/* Hero Section */}
      <div className='relative h-80 overflow-hidden' style={{background: `url(${shopimg3}) no-repeat`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className='absolute inset-0 bg-gradient-to-r from-neutral-900/70 to-neutral-900/40'></div>
        <motion.div
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          className='relative h-full flex flex-col justify-center px-6 sm:px-10 text-white'>
          <h1 className='font-bold text-5xl md:text-6xl mb-4'>Discover Our Collection</h1>
          <p className='text-neutral-200 text-lg max-w-2xl leading-relaxed'>
            Premium athletic wear designed for comfort, performance, and style. Elevate your active lifestyle with our curated collection.
          </p>
        </motion.div>
      </div>

      {/* Search Section */}
      <motion.div
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6}}
        className='bg-gradient-to-r from-neutral-100 to-neutral-50 px-6 sm:px-10 lg:px-16 py-8 border-b border-neutral-200'>
        <div className='max-w-4xl'>
          <h2 className='text-lg font-bold text-neutral-900 mb-4'>Search Products</h2>
          <div className='flex gap-3 flex-col sm:flex-row'>
            <div className='flex-1 relative'>
              <input
                type='text'
                placeholder='Search by product name...'
                value={searchTerm}
                onChange={handleSearch}
                className='w-full px-5 py-3 pl-12 bg-white border-2 border-neutral-300 rounded-lg focus:border-blue-700 focus:outline-none transition-colors text-neutral-900 placeholder-neutral-500 font-medium'
              />
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                fill='currentColor'
                className='absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-500 pointer-events-none'
                viewBox='0 0 16 16'>
                <path d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.02.062.04.098.058l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.058-.098zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0' />
              </svg>
            </div>
            {searchTerm && (
              <motion.button
                initial={{scale: 0.8, opacity: 0}}
                animate={{scale: 1, opacity: 1}}
                exit={{scale: 0.8, opacity: 0}}
                whileHover={{scale: 1.05}}
                whileTap={{scale: 0.95}}
                onClick={handleClearSearch}
                className='px-6 py-3 bg-gradient-to-r from-neutral-700 to-neutral-800 text-white rounded-lg font-semibold hover:from-neutral-600 hover:to-neutral-700 transition-all flex items-center gap-2 sm:whitespace-nowrap'>
                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' className='bi bi-x-circle' viewBox='0 0 16 16'>
                  <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16'/>
                  <path d='M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708'/>
                </svg>
                Clear
              </motion.button>
            )}
          </div>
          {searchTerm && (
            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{delay: 0.2}}
              className='mt-3 text-sm text-neutral-600 font-medium'>
              Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} matching "{searchTerm}"
            </motion.p>
          )}
        </div>
      </motion.div>

      <div className='flex bg-white'>
        <motion.div
          initial={{opacity: 0, x: -40}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.6}}
          className='w-60 lg:w-80 hidden sm:block bg-gradient-to-b from-neutral-50 to-white border-r border-neutral-200 sticky top-24 h-fit'>
          <div className='px-6 py-8'>
            <h1 className='text-2xl font-bold text-neutral-900 mb-8'>Filters</h1>

            {/* Category Filter */}
            <div className='mb-8'>
              <h2 className='text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-tag" viewBox="0 0 16 16">
                  <path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0z"/>
                  <path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1z"/>
                </svg>
                Category
              </h2>
              <div className='flex flex-col gap-2'>
                {['All', 'Top', 'Kit', 'Shoe', 'Hoodie', 'Pants', 'Legging'].map((cat) => (
                  <motion.button
                    key={cat}
                    whileHover={{scale: 1.02, x: 5}}
                    whileTap={{scale: 0.98}}
                    onClick={() => setCategory(cat)}
                    className={`text-left px-4 py-2 rounded-lg font-semibold transition-all ${
                      category === cat
                        ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg'
                        : 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300'
                    }`}>
                    {cat}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h2 className='text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-currency-dollar" viewBox="0 0 16 16">
                  <path d="M4 10.781c.148 1.667 1.513 2.85 3.591 2.85 2.117 0 3.566-1.23 3.566-3.556 0-1.541-.84-2.732-2.532-3.257-.618-.168-1.453-.054-2.468-.854-.745-.556-.966-1.033-.966-1.97 0-.736.592-1.326 1.527-1.326.953 0 1.528.711 1.716 2.189h1.039c-.104-1.829-1.042-2.958-2.755-2.958-1.74 0-2.796 1.109-2.996 2.748h-.906zm3.35-5.848c.679-.434 1.646-.912 1.646-2.189 0-.841-.649-1.407-1.646-1.407-.941 0-1.528.578-1.528 1.407 0 .749.545 1.589 1.528 2.189z"/>
                </svg>
                Sort by Price
              </h2>
              <div className='flex flex-col gap-2'>
                {[
                  { label: 'Low to High', value: 'Low to High' },
                  { label: 'High to Low', value: 'High to Low' }
                ].map((item) => (
                  <motion.button
                    key={item.value}
                    whileHover={{scale: 1.02, x: 5}}
                    whileTap={{scale: 0.98}}
                    onClick={() => setPrice(item.value as 'Low to High' | 'High to Low')}
                    className={`text-left px-4 py-2 rounded-lg font-semibold transition-all ${
                      price === item.value
                        ? 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-lg'
                        : 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300'
                    }`}>
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Area */}
        <div className='flex-1 px-4 sm:px-6 lg:px-10 py-8'>
          {/* Mobile Filter Button and Title */}
          <div className='flex justify-between items-center sm:hidden mb-6'>
            <motion.button
              onClick={() => setFilter(!filter)}
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              className='flex gap-2 px-4 place-items-center py-2 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white rounded-lg font-semibold hover:from-neutral-800 hover:to-neutral-700 transition-all'>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-list-ul" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m-3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/>
                    </svg>
              Filters
            </motion.button>
            <h1 className='text-2xl font-bold text-neutral-900'>
              {category === 'All' ? 'All Products' : 
               category === 'Top' ? 'Tops' :
               category === 'Kit' ? 'Kits' :
               category === 'Shoe' ? 'Shoes' :
               category === 'Hoodie' ? 'Hoodies' :
               category === 'Pants' ? 'Pants' : 'Leggings'}
            </h1>
          </div>

          {/* Mobile Filter Modal */}
          <AnimatePresence>
            {filter && (
              <motion.div
                initial={{opacity: 0, y: -20}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -20}}
                transition={{duration: 0.3}}
                className='mb-6 bg-gradient-to-b from-neutral-100 to-neutral-50 rounded-lg p-6 border border-neutral-200'>
                <div className='flex justify-between items-center mb-4'>
                  <h3 className='text-lg font-bold text-neutral-900'>Filter Options</h3>
                  <button onClick={() => setFilter(false)} className='text-neutral-600 hover:text-neutral-900'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                    </svg>
                  </button>
                </div>

                <div className='grid grid-cols-1 gap-6'>
                  <div>
                    <h4 className='font-bold text-neutral-900 mb-3'>Category</h4>
                    <div className='flex flex-wrap gap-2'>
                      {['All', 'Top', 'Kit', 'Shoe', 'Hoodie', 'Pants', 'Legging'].map((cat) => (
                        <motion.button
                          key={cat}
                          whileHover={{scale: 1.05}}
                          whileTap={{scale: 0.95}}
                          onClick={() => [setCategory(cat), setFilter(false)]}
                          className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                            category === cat
                              ? 'bg-blue-700 text-white shadow-lg'
                              : 'bg-white text-neutral-700 border border-neutral-300 hover:border-blue-700'
                          }`}>
                          {cat}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className='font-bold text-neutral-900 mb-3'>Sort by Price</h4>
                    <div className='flex gap-2'>
                      {[
                        { label: 'Low to High', value: 'Low to High' },
                        { label: 'High to Low', value: 'High to Low' }
                      ].map((item) => (
                        <motion.button
                          key={item.value}
                          whileHover={{scale: 1.05}}
                          whileTap={{scale: 0.95}}
                          onClick={() => [setPrice(item.value as 'Low to High' | 'High to Low'), setFilter(false)]}
                          className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                            price === item.value
                              ? 'bg-emerald-700 text-white shadow-lg'
                              : 'bg-white text-neutral-700 border border-neutral-300 hover:border-emerald-700'
                          }`}>
                          {item.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.5, staggerChildren: 0.1}}
            className="grid grid-cols-1 min-[375px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 space-y-5 py-8">
            <AnimatePresence mode="wait">
              {renderSection(category, pages[category.toLowerCase() as keyof typeof pages] || 1)}
            </AnimatePresence>
          </motion.div>

          {/* Pagination */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5}}
            className="flex justify-center flex-wrap gap-2 mt-8 py-8">
            {/* Prev Button */}
            <motion.button
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              onClick={() => setPages((prev) => ({
                ...prev,
                [category.toLowerCase()]: Math.max(1, prev[category.toLowerCase() as keyof typeof pages] - 1)
              }))}
              disabled={pages[category.toLowerCase() as keyof typeof pages] === 1}
              className="px-4 py-2 bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all">
              ← Prev
            </motion.button>

            {/* Page Numbers */}
            <div className='flex flex-wrap gap-2 justify-center'>
              {Array.from(
                { length: Math.ceil((category === 'All' ? products : products.filter((product) => product.category === category)).length / perPage) },
                (_, index) => {
                  const pageNum = index + 1;
                  const currentPage = pages[category.toLowerCase() as keyof typeof pages] || 1;
                  return (
                    <motion.button
                      key={pageNum}
                      whileHover={{scale: 1.05}}
                      whileTap={{scale: 0.95}}
                      onClick={() => setPages((prev) => ({
                        ...prev,
                        [category.toLowerCase()]: pageNum
                      }))}
                      className={`w-10 h-10 rounded-lg font-bold transition-all ${
                        currentPage === pageNum
                          ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg'
                          : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-900'
                      }`}>
                      {pageNum}
                    </motion.button>
                  );
                }
              )}
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              onClick={() => {
                const totalPages = Math.ceil((category === 'All' ? products : products.filter((product) => product.category === category)).length / perPage);
                setPages((prev) => ({
                  ...prev,
                  [category.toLowerCase()]: Math.min(totalPages, prev[category.toLowerCase() as keyof typeof pages] + 1)
                }));
              }}
              disabled={pages[category.toLowerCase() as keyof typeof pages] === Math.ceil((category === 'All' ? products : products.filter((product) => product.category === category)).length / perPage)}
              className="px-4 py-2 bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all">
              Next →
            </motion.button>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
    </div>
  );
};

