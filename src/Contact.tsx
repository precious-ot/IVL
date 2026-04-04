import { ChangeEvent, FormEvent, useState, useEffect } from "react";
import CartDrawer from "./ShopComponent/CartDrawer";
import Login from "./Components/Login";
import Footer from "./Components/Footer";
import { Link } from "react-router-dom";
import { useStoreContext } from "./ShopComponent/context/StoreContext";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "./Nav";
 
type contactProp = {
  name: string;
  email: string;
  phone: string;
  message: string;
  agree: boolean;
}

type contactError = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  agree?: string;
}

export default function Contact() {
    const { cart, wishlist, removeFromCart, subtotal, updateQuantity, clearCart } = useStoreContext();
      const [openCart, setOpenCart] = useState<boolean>(false);
      const [menu, setMenu] = useState<boolean>(false);
      const [login, setLogin] = useState<boolean>(false);
    const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [contact, setContact] = useState<boolean>(true);
      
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

    const [formData, setFormData] = useState<contactProp>({
      name: "",
      email: "",
      phone: "",
      message: "",
      agree: false
    });

    const [error, setError] = useState<contactError>({});
    const [loading, setLoading] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const {name, value} = e.target;

      setFormData((prev) => ({
        ...prev, 
        [name]: value,
      }));
    };

    const validate = (): contactError => {
      const newErrors: contactError = {};

      if(!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if(!formData.email.includes("@")) {
        newErrors.email = "Valid email is required"
      }

      if(formData.phone.length < 11) {
        newErrors.phone = "Phone number must be at least 11 digits"
      }

      if(!formData.message.trim()) {
        newErrors.message = "Message cannot be empty"
      } 
      
      if(!formData.agree){
        newErrors.agree = "You must agree before seding";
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
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        message: "",
        phone: "",
        agree: false
      });
      setError({});
      setTimeout(() => setSuccess(false), 9000);
    };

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
                        <li onClick={() => setContact(true)} className={`uppercase hover:bg-neutral-800 py-6 px-8 text-start border-b-1 border-neutral-800 font-medium text-sm flex place-items-center gap-3 ${contact ? "bg-neutral-800" : ""}`}>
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
      <div className="bg-gradient-to-b from-neutral-50 to-white min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 py-20 px-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Get in Touch</h1>
            <p className="text-neutral-300 text-lg">
              Have a question or want to work with us? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>

        {/* Contact Info Section */}
        <div className="py-16 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Location Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-8 shadow-md border border-neutral-200 text-center hover:shadow-lg transition-shadow"
              >
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0066cc" className="bi bi-geo-alt" viewBox="0 0 16 16">
                    <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
                    <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">Store Location</h3>
                <p className="text-neutral-600 mb-4">14 Ringe Lane, Las Vegas, NV, 89156 United States</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  View on Map →
                </motion.button>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-8 shadow-md border border-neutral-200 text-center hover:shadow-lg transition-shadow"
              >
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#9333ea" className="bi bi-telephone" viewBox="0 0 16 16">
                    <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">Call Us</h3>
                <p className="text-neutral-600 mb-1">+1 (234) 567-8900</p>
                <p className="text-neutral-500 text-sm mb-4">Mon-Fri, 9AM-6PM EST</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-purple-600 font-semibold hover:text-purple-700 transition-colors"
                >
                  Call Now →
                </motion.button>
              </motion.div>

              {/* Email Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-8 shadow-md border border-neutral-200 text-center hover:shadow-lg transition-shadow"
              >
                <div className="bg-gradient-to-br from-green-100 to-green-50 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#16a34a" className="bi bi-envelope" viewBox="0 0 16 16">
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">Email Us</h3>
                <p className="text-neutral-600 mb-1">ivlwears@gmail.com</p>
                <p className="text-neutral-500 text-sm mb-4">We'll get back to you within 24 hours</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-green-600 font-semibold hover:text-green-700 transition-colors"
                >
                  Email Us →
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Business Hours & Response Times Section */}
        <div className="py-16 px-5 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-8 border border-blue-200"
              >
                <div className="flex items-center gap-3 mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#0066cc" className="bi bi-clock-fill" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 3.5a.5.5 0 0 0-1 0V8a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 7.71z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-neutral-900">Business Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-blue-100">
                    <span className="text-neutral-700 font-semibold">Monday - Friday</span>
                    <span className="text-blue-600 font-bold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-blue-100">
                    <span className="text-neutral-700 font-semibold">Saturday</span>
                    <span className="text-blue-600 font-bold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-blue-100">
                    <span className="text-neutral-700 font-semibold">Sunday</span>
                    <span className="text-neutral-500">Closed</span>
                  </div>
                  <div className="mt-6 p-4 bg-blue-100 rounded-lg">
                    <p className="text-sm text-neutral-700">
                      <strong>⏱️ Response Time:</strong> We typically respond within 24 hours on business days.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Department Selection */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8 border border-purple-200"
              >
                <div className="flex items-center gap-3 mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#9333ea" className="bi bi-diagram-3" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M6 3.5A1.5 1.5 0 1 1 4.5 5H1v1h3.5A1.5 1.5 0 1 1 6 3.5zm4 0A1.5 1.5 0 1 1 8.5 5H15V3.5a1.5 1.5 0 1 1 1.5 1.5zm.5 5v-2H6v4h5.5a1.5 1.5 0 1 1 0 3H4v1h7.5a2.5 2.5 0 1 0 0-5z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-neutral-900">Department</h3>
                </div>
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-white border-2 border-purple-200 hover:border-purple-400 transition-all font-semibold text-neutral-700"
                  >
                    📧 Sales & Inquiries
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-white border-2 border-purple-200 hover:border-purple-400 transition-all font-semibold text-neutral-700"
                  >
                    💬 Customer Support
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-white border-2 border-purple-200 hover:border-purple-400 transition-all font-semibold text-neutral-700"
                  >
                    ↩️ Returns & Refunds
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-white border-2 border-purple-200 hover:border-purple-400 transition-all font-semibold text-neutral-700"
                  >
                    🤝 Partnerships
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-white border-2 border-purple-200 hover:border-purple-400 transition-all font-semibold text-neutral-700"
                  >
                    🎁 Other Inquiries
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Self-Service Help Section */}
        <div className="py-16 px-5 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Need Quick Help?</h2>
              <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                Find answers to common questions and solve issues faster with our self-service resources.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Track Order */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-6 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#0066cc" className="bi bi-box-seam" viewBox="0 0 16 16">
                    <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5h2.396l.923-2.496.923 2.496h2.396zM14 4.5v6.832L8.5 15.5H2V4.5h12zm-13 1a1 1 0 0 0-1 1v6.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6.5a1 1 0 0 0-1-1H1z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">Track Order</h4>
                <p className="text-neutral-600 text-sm">Check your order status and delivery date</p>
              </motion.div>

              {/* Size Guide */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-6 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="bg-purple-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#9333ea" className="bi bi-rulers" viewBox="0 0 16 16">
                    <path d="M1 0a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5v-1H2v-1h4v-1H2v-1h4v-1H2v-1h4v-1H2v-1h4V9H2V8h4V7H2V6h4V5H2V4h4V3H2V2h4V1H1z" />
                    <path d="M15 0a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5v-1h4v-1h-4v-1h4v-1h-4v-1h4v-1h-4v-1h4V9h-4V8h4V7h-4V6h4V5h-4V4h4V3h-4V2h4V1h-4V0z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">Size Guide</h4>
                <p className="text-neutral-600 text-sm">Find your perfect fit with our sizing charts</p>
              </motion.div>

              {/* Returns Policy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-6 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#16a34a" className="bi bi-arrow-counterclockwise" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z" />
                    <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192l-2.36 1.966c-.12.1-.12.284 0 .384L7.59 4.658a.25.25 0 0 0 .41-.192z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">Returns Policy</h4>
                <p className="text-neutral-600 text-sm">Learn about our return and exchange process</p>
              </motion.div>

              {/* FAQ */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg p-6 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="bg-orange-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#ff6b35" className="bi bi-question-circle-fill" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.496 6.033h.825c.268 0 .497.213.497.476 0 .253-.181.490-.53.622a.75.75 0 1 0 .735 1.307c.769-.33 1.296-1.139 1.296-2.03 0-.852-.635-1.543-1.498-1.543-.996 0-1.593.694-1.904 1.646-.095.245.002.508.224.663.224.155.452.082.588-.088zm.926 2.645c0 .683-.55 1.237-1.228 1.237s-1.228-.554-1.228-1.237.55-1.237 1.228-1.237 1.228.554 1.228 1.237z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">Common FAQ</h4>
                <p className="text-neutral-600 text-sm">Check answers to frequently asked questions</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="py-16 px-5 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Visit Our Store</h2>
              <p className="text-neutral-600 text-lg">Stop by our physical location or find us on the map</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Map */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-lg overflow-hidden shadow-lg border border-neutral-200"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3033.5047768819366!2d-115.1!3d36.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c0f0f0f0f0f1%3A0xf0f0f0f0f0f0f0f0!2s14%20Ringe%20Lane%2C%20Las%20Vegas%2C%20NV%2089156!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="400"
                  title="map"
                  style={{ border: "none" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>

              {/* Store Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">📍 Store Location</h3>
                  <p className="text-neutral-700 text-lg mb-2">14 Ringe Lane</p>
                  <p className="text-neutral-700 text-lg mb-2">Las Vegas, NV 89156</p>
                  <p className="text-neutral-700 text-lg">United States</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">🕐 Opening Hours</h3>
                  <ul className="space-y-2 text-neutral-700">
                    <li><strong>Mon-Fri:</strong> 9:00 AM - 6:00 PM</li>
                    <li><strong>Sat:</strong> 10:00 AM - 4:00 PM</li>
                    <li><strong>Sun:</strong> Closed</li>
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 px-6 font-bold rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-map" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="m14.071 4.257 1.564-.782A.5.5 0 0 0 15 3.5V2a.5.5 0 0 0-.5-.5h-1A.5.5 0 0 0 13 2v2.5a.5.5 0 0 0 1.071.257zm-4.832 7.766L9.5 15v-4.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V15l-1.071-.535A1 1 0 0 0 3 14h-1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-1a1 1 0 0 0-.929.564z" />
                  </svg>
                  Get Directions
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="py-16 px-5 bg-neutral-50">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Send us a Message</h2>
              <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                Fill out the form below and we'll get back to you as soon as possible. Your message is important to us.
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg p-8 md:p-12"
              onSubmit={handleSubmit}
            >
              {success && (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 flex gap-3"
                >
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-green-700 font-semibold">Message sent successfully! We'll be in touch soon.</p>
                </motion.div>
              )}

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <motion.input
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    placeholder="Your Full Name"
                    value={formData.name}
                    name="name"
                    onChange={handleChange}
                    type="text"
                    className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-colors font-medium text-neutral-900 placeholder:text-neutral-400"
                  />
                  {error.name && (
                    <motion.p
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-red-500 text-sm mt-1 font-semibold"
                    >
                      {error.name}
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <motion.input
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    placeholder="Your Email Address"
                    value={formData.email}
                    name="email"
                    onChange={handleChange}
                    type="email"
                    className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-colors font-medium text-neutral-900 placeholder:text-neutral-400"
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
              </div>

              {/* Phone */}
              <div className="mb-6">
                <motion.input
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  placeholder="Your Phone Number"
                  value={formData.phone}
                  name="phone"
                  onChange={handleChange}
                  type="tel"
                  className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-colors font-medium text-neutral-900 placeholder:text-neutral-400"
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

              {/* Message */}
              <div className="mb-6">
                <motion.textarea
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  placeholder="Your Message..."
                  value={formData.message}
                  name="message"
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-neutral-50 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-colors font-medium text-neutral-900 placeholder:text-neutral-400 resize-none"
                />
                {error.message && (
                  <motion.p
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-red-500 text-sm mt-1 font-semibold"
                  >
                    {error.message}
                  </motion.p>
                )}
              </div>

              {/* Checkbox */}
              <div className="mb-8 flex gap-3 items-start">
                <input
                  checked={formData.agree}
                  name="agree"
                  onChange={handleChange}
                  type="checkbox"
                  className="w-5 h-5 mt-1 accent-blue-600 cursor-pointer"
                />
                <label className="text-neutral-600 font-medium">
                  I accept the terms & conditions and I understand that my data will be held securely in accordance with the privacy policy.
                </label>
              </div>
              {error.agree && (
                <motion.p
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-red-500 text-sm mb-6 font-semibold"
                >
                  {error.agree}
                </motion.p>
              )}

              {/* Submit Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-neutral-900 to-neutral-800 text-white py-3 px-6 font-bold text-lg rounded-lg hover:from-neutral-800 hover:to-neutral-700 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                {loading ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="animate-spin" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z" />
                      <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                    </svg>
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>

        <Footer />
      </div>
        </div>
        </div>
    )
}