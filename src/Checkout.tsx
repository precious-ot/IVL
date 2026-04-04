
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChangeEvent, FormEvent} from "react";
import Footer from "./Components/Footer";
import { motion, AnimatePresence } from 'framer-motion';
import Login from "./Components/Login";
import Nav from './Nav';
import { useStoreContext } from "./ShopComponent/context/StoreContext";
import CartDrawer from './ShopComponent/CartDrawer';

type contactProp = {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  country: string;
  postcode: string;
  city: string;
  address: string;
}

type contactError = {
  firstname?: string;
  lastname?: string;
  email?: string;
  phone?: string;
  country?: string;
  postcode?: string;
  city?: string;
  address?: string;
}


export default function Checkout() {
   const [menu, setMenu] = useState<boolean>(false);
   const { cart, wishlist, clearCart, removeFromCart, shipping, updateQuantity, total, subtotal, discount} = useStoreContext();
   const [login, setLogin] = useState<boolean>(false);
   const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
  const [showAlert, setShowAlert] = useState<boolean>(false); 
  const [checkout, setCheckout] = useState<boolean>(true);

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

       const [formData, setFormData] = useState<contactProp>({
        firstname: "",
        lastname: "",
        email: "",
          phone: "",
          country: "",
            postcode: "",
           city: "",
         address: "",
       });
   
       const [error, setError] = useState<contactError>({});
       const [loading, setLoading] = useState<boolean>(false);
   
       const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
         const {name, value} = e.target;
   
         setFormData((prev) => ({
           ...prev, 
           [name]: value,
         }));
       };
   
       const validate = (): contactError => {
         const newErrors: contactError = {};
   
         if(!formData.firstname.trim()) {
           newErrors.firstname = "Firstname is required";
         }

         if(!formData.lastname.trim()) {
           newErrors.lastname = "Lastname is required";
         }
   
         if(!formData.email.includes("@")) {
           newErrors.email = "Valid email is required"
         }
   
         if(formData.phone.length < 11) {
           newErrors.phone = "Phone number must be at least 11 digits"
         }
   
         if(!formData.address.trim()) {
           newErrors.address = "Address is required"
         } 
         
         if(!formData.city.trim()) {
           newErrors.city = "City is required"
         } 

         if(!formData.country.trim()) {
           newErrors.country = "Country is required"
         } 
   
         return newErrors
       }
   
       const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
         e.preventDefault();
   
         const validationError = validate();
         if(Object.keys(validationError).length > 0){
           setError(validationError);
           return;
         }
   
         setLoading(true);
   
         await new Promise((resolve) => setTimeout(resolve, 2000));
   
         console.log("form submitted", formData);
         setLoading(false);
         setFormData({
           firstname: "",
           lastname: "",
           email: "",
           phone: "",
           country: "",
           postcode: "",
           city: "",
           address: "",
         });
         setError({});
       };
  
   const [openCart, setOpenCart] = useState<boolean>(false);
     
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
            <AnimatePresence>
            <motion.div 
            initial={{x: "100%"}}   
           animate={{x: 0}}
           exit={{x: "-100%"}}
           transition={{duration: 0.8}}
            className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white px-6 py-3 rounded shadow-lg z-80 text-lg font-semibold transition-opacity duration-300">
                     {isLoggedIn ? "Welcome!" : "Logged out!"}
                     </motion.div>
                     </AnimatePresence>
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
                      <li onClick={() => setCheckout(true)} className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 ${checkout ? "bg-neutral-800" : ""}`}>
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
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 py-12 px-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Secure Checkout</h1>
            <p className="text-neutral-300 text-lg">Complete your purchase with confidence</p>
          </motion.div>
        </div>

        {/* Progress Steps */}
        <div className="bg-white py-8 px-5 border-b border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center max-w-md mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-lg">✓</div>
                <p className="text-sm font-semibold text-neutral-600 mt-2">Cart</p>
              </motion.div>

              <div className="flex-1 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-2"></div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                <p className="text-sm font-semibold text-neutralf-900 mt-2">Details</p>
              </motion.div>

              <div className="flex-1 h-1 bg-neutral-300 mx-2"></div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 h-10 bg-neutral-300 text-neutral-600 rounded-full flex items-center justify-center font-bold text-lg">3</div>
                <p className="text-sm font-semibold text-neutral-600 mt-2">Payment</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Main Checkout Section */}
        <div className="bg-gradient-to-b from-white to-neutral-50 py-16 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Billing Form - Left Side */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <div className="bg-white rounded-lg shadow-lg p-8 border border-neutral-200">
                  {/* Form Header */}
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-2">Billing Details</h2>
                    <p className="text-neutral-600">Please provide your information to proceed</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Fields */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">First Name *</label>
                        <input
                          onChange={handleChange}
                          value={formData.firstname}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="firstname"
                          type="text"
                          placeholder="John"
                        />
                        {error.firstname && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.firstname}
                          </motion.p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">Last Name *</label>
                        <input
                          onChange={handleChange}
                          value={formData.lastname}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="lastname"
                          type="text"
                          placeholder="Doe"
                        />
                        {error.lastname && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.lastname}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>

                    {/* Email & Phone */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">Email *</label>
                        <input
                          onChange={handleChange}
                          value={formData.email}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                        />
                        {error.email && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.email}
                          </motion.p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">Phone *</label>
                        <input
                          onChange={handleChange}
                          value={formData.phone}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="phone"
                          type="tel"
                          placeholder="+1 (234) 567-8900"
                        />
                        {error.phone && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.phone}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>

                    {/* Address */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <label className="block text-sm font-bold text-neutral-900 mb-2">Street Address *</label>
                      <input
                        onChange={handleChange}
                        value={formData.address}
                        className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                        name="address"
                        type="text"
                        placeholder="123 Main Street"
                      />
                      {error.address && (
                        <motion.p
                          initial={{ x: "100%" }}
                          animate={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-red-500 text-sm mt-1 font-semibold"
                        >
                          {error.address}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Country, City, Postcode */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                    >
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">Country *</label>
                        <input
                          onChange={handleChange}
                          value={formData.country}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="country"
                          type="text"
                          placeholder="United States"
                        />
                        {error.country && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.country}
                          </motion.p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">City *</label>
                        <input
                          onChange={handleChange}
                          value={formData.city}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="city"
                          type="text"
                          placeholder="New York"
                        />
                        {error.city && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.city}
                          </motion.p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-neutral-900 mb-2">Postcode / ZIP *</label>
                        <input
                          onChange={handleChange}
                          value={formData.postcode}
                          className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                          name="postcode"
                          type="text"
                          placeholder="10001"
                        />
                        {error.postcode && (
                          <motion.p
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1 font-semibold"
                          >
                            {error.postcode}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-gradient-to-r from-neutral-900 to-neutral-800 text-white font-bold py-3 px-6 rounded-lg hover:from-neutral-800 hover:to-neutral-700 transition-all flex items-center justify-center gap-2 shadow-lg text-lg"
                    >
                      {loading ? (
                        <>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            className="animate-spin"
                            viewBox="0 0 16 16"
                          >
                            <path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z" />
                            <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
                          </svg>
                          Processing...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-lock-fill" viewBox="0 0 16 16">
                            <path d="M5 1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h2V1z" />
                          </svg>
                          Complete Purchase
                        </>
                      )}
                    </motion.button>

                    {/* Security Info */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#16a34a" className="bi bi-shield-check flex-shrink-0" viewBox="0 0 16 16">
                        <path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.856C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.784a.361.361 0 0 1 .266.334c.264 2.289.645 4.826.605 6.437l-.003.092a.36.36 0 0 1-.122.236 12.93 12.93 0 0 1-.868 1.355 11.738 11.738 0 0 1-2.15 2.008c-.711.635-1.15.584-1.335.584h-.548c-.178 0-.462.148-1.335-.584A11.738 11.738 0 0 1 3.636 10.4a12.88 12.88 0 0 1-.868-1.355.36.36 0 0 1-.122-.236l-.003-.092c-.04-1.611.341-4.148.605-6.437a.361.361 0 0 1 .266-.334c.658-.129 1.777-.484 2.887-.784z" />
                        <path d="m10.854 7.146-3.5 3.5a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7 9.793l3.146-3.147a.5.5 0 0 1 .708.708z" />
                      </svg>
                      <p className="text-sm text-green-700 font-semibold">Your checkout is secure and encrypted with SSL technology</p>
                    </motion.div>
                  </form>
                </div>
              </motion.div>

              {/* Order Summary - Right Side */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-24">
                  <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-lg shadow-lg p-8 border border-neutral-200">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-6 pb-4 border-b-2 border-neutral-200">Order Summary</h3>

                    {/* Cart Items */}
                    <div className="mb-6 max-h-96 overflow-y-auto">
                      {cart.length === 0 ? (
                        <p className="text-neutral-600 text-center py-8">Your cart is empty</p>
                      ) : (
                        <ul className="space-y-3">
                          {cart.map((item, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: idx * 0.05 }}
                              className="flex justify-between items-start bg-white p-3 rounded-lg border border-neutral-200"
                            >
                              <div className="flex-1">
                                <p className="font-semibold text-neutral-900 text-sm">{item.name}</p>
                                <p className="text-xs text-neutral-500 mt-1">Qty: {item.quantity}</p>
                              </div>
                              <p className="font-bold text-neutral-900">${(item.price * (item.quantity || 1)).toFixed(2)}</p>
                            </motion.li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Summary Lines */}
                    <div className="space-y-3 border-t-2 border-neutral-200 pt-6">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex justify-between items-center"
                      >
                        <span className="text-neutral-700 font-medium">Subtotal</span>
                        <span className="text-neutral-900 font-bold">${subtotal}</span>
                      </motion.div>

                      {discount > 0 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                          className="flex justify-between items-center text-green-600"
                        >
                          <span className="font-medium">Discount</span>
                          <span className="font-bold">-${discount}</span>
                        </motion.div>
                      )}

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex justify-between items-center"
                      >
                        <span className="text-neutral-700 font-medium">Shipping</span>
                        <span className="text-neutral-900 font-bold">{shipping === 0 ? "Free" : `$${shipping}`}</span>
                      </motion.div>
                    </div>

                    {/* Total */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="mt-6 pt-6 border-t-2 border-neutral-300 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-lg p-4"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-white font-bold text-lg">Total</span>
                        <span className="text-white font-bold text-3xl">${total}</span>
                      </div>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="mt-6 pt-6 border-t border-neutral-200"
                    >
                      <p className="text-xs text-neutral-600 text-center mb-3 font-semibold">Secure & Trusted</p>
                      <div className="flex gap-2 justify-center">
                        <div className="flex items-center gap-1 bg-white rounded px-2 py-1 border border-neutral-200">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="#16a34a" className="bi bi-shield-check" viewBox="0 0 16 16">
                            <path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.856C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.784a.361.361 0 0 1 .266.334c.264 2.289.645 4.826.605 6.437l-.003.092a.36.36 0 0 1-.122.236 12.93 12.93 0 0 1-.868 1.355 11.738 11.738 0 0 1-2.15 2.008c-.711.635-1.15.584-1.335.584h-.548c-.178 0-.462.148-1.335-.584A11.738 11.738 0 0 1 3.636 10.4a12.88 12.88 0 0 1-.868-1.355.36.36 0 0 1-.122-.236l-.003-.092c-.04-1.611.341-4.148.605-6.437a.361.361 0 0 1 .266-.334c.658-.129 1.777-.484 2.887-.784z" />
                            <path d="m10.854 7.146-3.5 3.5a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7 9.793l3.146-3.147a.5.5 0 0 1 .708.708z" />
                          </svg>
                          <span className="text-xs font-bold text-neutral-700">SSL</span>
                        </div>
                        <div className="flex items-center gap-1 bg-white rounded px-2 py-1 border border-neutral-200">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="#0066cc" className="bi bi-credit-card" viewBox="0 0 16 16">
                            <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1H2zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7z" />
                          </svg>
                          <span className="text-xs font-bold text-neutral-700">Pay</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <Footer />
        </div>
        
        </div>
    )
}