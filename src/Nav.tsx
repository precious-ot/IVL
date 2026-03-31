import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

type navProp = {
    toggleOpen: () => void;
    cartCount: number;
    wishlistCount: number;
    openCart: () => void;
    isLoggedIn: boolean;
    handleLogout: () => void;
    handleLogin: () => void;
}

export default function Nav({toggleOpen, cartCount, openCart, wishlistCount, handleLogin, handleLogout, isLoggedIn}: navProp) {
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const location = useLocation();

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Shop', path: '/shop' },
        { label: 'About', path: '/about' },
        { label: 'Checkout', path: '/checkout' },
        { label: 'Contact', path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;
    
    return(
        <nav className="flex px-4 md:px-6 lg:px-8 place-items-center gap-5 xl:gap-10 h-20 md:h-24 gap-4">
            {/* Desktop Navigation Links */}
            <div className="hidden sm:flex items-center gap-2 lg:gap-4">
                {navItems.map((item, idx) => (
                    <motion.div
                        key={idx}
                        onMouseEnter={() => setHoveredLink(item.label)}
                        onMouseLeave={() => setHoveredLink(null)}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Link 
                            to={item.path}
                            className={`relative px-3 lg:px-4 py-2 text-xs lg:text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                                isActive(item.path)
                                    ? 'text-neutral-700'
                                    : hoveredLink === item.label 
                                    ? 'text-neutral-700' 
                                    : 'text-neutral-700 hover:text-neutral-900'
                            }`}
                        >
                            {item.label}
                            {(hoveredLink === item.label || isActive(item.path)) && (
                                <motion.div
                                    layoutId="underline"
                                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                                        isActive(item.path)
                                            ? 'bg-gradient-to-r from-neutral-700 to-neutral-900'
                                            : 'bg-gradient-to-r from-neutral-300 to-neutral-600'
                                    }`}
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Logo */}
            <motion.div 
                className=" text-start grow-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <Link to="/">
                    <h1 className={`text-5xl md:text-6xl font-bold font-serif text-shadow-lg/20 shadow-neutral-500 bg-clip-text text-transparent transition-all duration-300 cursor-pointer ${
                        isActive('/')
                            ? 'bg-gradient-to-r from-neutral-800 to-neutral-900'
                            : 'bg-gradient-to-r from-neutral-900 to-neutral-700 hover:from-neutral-800 hover:to-neutral-900'
                    }`}>
                        IVL
                    </h1>
                </Link>
            </motion.div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
                {/* Wishlist */}
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center"
                >
                    <Link to="/wishlist" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-neutral-900 hover:text-red-500 transition-colors" viewBox="0 0 16 16">
                            <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                        </svg>
                        {wishlistCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                            >
                                {wishlistCount}
                            </motion.span>
                        )}
                    </Link>
                </motion.div>

                {/* Cart */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={openCart}
                    className="flex flex-col items-center p-2 rounded-lg hover:bg-neutral-100 transition-colors relative"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-neutral-900 hover:text-blue-600 transition-colors" viewBox="0 0 16 16">
                        <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
                    </svg>
                    {cartCount > 0 && (
                        <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                        >
                            {cartCount}
                        </motion.span>
                    )}
                </motion.button>

                {/* Auth Button */}
                <div className="hidden md:flex">
                    {isLoggedIn ? (
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogout}
                            className="px-4 py-2 bg-gradient-to-r from-neutral-700 to-neutral-800 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow text-sm uppercase tracking-wide"
                        >
                            Log Out
                        </motion.button>
                    ) : (
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogin}
                            className="px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow text-sm uppercase tracking-wide"
                        >
                            Log In
                        </motion.button>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleOpen}
                    className="sm:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-neutral-900" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
                    </svg>
                </motion.button>
            </div>
        </nav>
    )
}