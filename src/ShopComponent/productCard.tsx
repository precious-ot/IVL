import { Product } from "./types/product";
import { motion, AnimatePresence } from "framer-motion";

type prop = {
    product: Product;
    onAddToCart: (product: Product) => void;
    onAddToWishlist: (product: Product) => void;
    isWishlist: boolean;
}

export default function ProductCard({ product, onAddToCart, onAddToWishlist, isWishlist }: prop) {
    return (
        <AnimatePresence>
        <motion.div
         whileHover={{y: -8}}
         layout
         initial={{opacity: 0, y: 50}}
         animate={{opacity: 1, y: 0}}
         exit={{opacity: 0, y: 50}}
         transition={{duration: 0.4, ease: "easeOut"}}
         className="product-card w-full rounded-xl overflow-hidden border border-neutral-200 shadow-md hover:shadow-2xl transition-all duration-300 bg-white">
            
            <div className="relative h-64 sm:h-72 overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200">
                <motion.img
                 src={product.image}
                 className="w-full h-full object-cover"
                 alt={product.name}
                 whileHover={{scale: 1.08}}
                 transition={{duration: 0.4}}
                />
                
                {/* Quick Action Overlay */}
                <motion.div
                 initial={{opacity: 0}}
                 whileHover={{opacity: 1}}
                 transition={{duration: 0.3}}
                 className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent flex items-end justify-center pb-4">
                    <motion.button
                     whileHover={{scale: 1.05}}
                     whileTap={{scale: 0.95}}
                     onClick={() => onAddToCart(product)}
                     className="px-6 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-bold rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg">
                        Quick Add
                    </motion.button>
                </motion.div>

                {/* Wishlist Button - Top Right */}
                <motion.button
                 whileHover={{scale: 1.15}}
                 whileTap={{scale: 0.9}}
                 onClick={() => onAddToWishlist(product)}
                 className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all">
                    <motion.div
                     animate={{scale: isWishlist ? [1, 1.3, 1] : 1}}
                     transition={{duration: 0.3}}>
                        {isWishlist ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#ef4444" className="bi bi-heart-fill" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#9ca3af" className="bi bi-heart" viewBox="0 0 16 16">
                                <path d="m8 2.748-.717-.737C5.6.281 2.514.293 1.035 3.074.18 5.124 0 7.088 0 8.5c0 7 8 13 8 13s8-6 8-13V8.5c0-.75.099-1.964-.736-3.426C13.486.09 10.4.1 8.717 2.01L8 2.748zM8 15C-7.333 11.11-8 5.571-8 4.5-8 1.276-5.58-1.333-2.5-1.333S2.5 1.276 2.5 4.5c0 1.071-.333 7.11 5.5 10.5z"/>
                            </svg>
                        )}
                    </motion.div>
                </motion.button>
            </div>

            {/* Content Section */}
            <div className="p-4 sm:p-5 bg-white">
                {/* Product Name */}
                <motion.h3
                 initial={{opacity: 0}}
                 animate={{opacity: 1}}
                 transition={{delay: 0.1}}
                 className="font-bold text-neutral-900 text-lg mb-2 line-clamp-2 hover:text-blue-700 transition-colors">
                    {product.name}
                </motion.h3>

                {/* Category Badge */}
                <motion.div
                 initial={{opacity: 0, y: 5}}
                 animate={{opacity: 1, y: 0}}
                 transition={{delay: 0.15}}
                 className="mb-3">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-xs font-bold rounded-full">
                        {product.category}
                    </span>
                </motion.div>

                {/* Price Section */}
                <motion.div
                 initial={{opacity: 0}}
                 animate={{opacity: 1}}
                 transition={{delay: 0.2}}
                 className="mb-4 flex items-baseline gap-2">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        ${product.price}
                    </span>
                    <span className="text-sm text-neutral-500 line-through">
                        ${(parseFloat(product.price.toString()) * 1.15).toFixed(2)}
                    </span>
                </motion.div>

                {/* Rating/Reviews (Optional) */}
                <motion.div
                 initial={{opacity: 0}}
                 animate={{opacity: 1}}
                 transition={{delay: 0.25}}
                 className="mb-4 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill={i < 4 ? "#fbbf24" : "#d1d5db"} className="bi bi-star-fill" viewBox="0 0 16 16">
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.283.95l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.388 2.256z"/>
                        </svg>
                    ))}
                    <span className="text-xs text-neutral-500 ml-2">(4 reviews)</span>
                </motion.div>

                {/* Add to Cart Button */}
                <motion.button
                 whileHover={{scale: 1.02}}
                 whileTap={{scale: 0.98}}
                 onClick={() => onAddToCart(product)}
                 className="w-full py-2 px-4 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white font-bold rounded-lg hover:from-neutral-800 hover:to-neutral-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z"/>
                        <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/>
                    </svg>
                    Add to Cart
                </motion.button>

                {/* Stock Status */}
                <motion.div
                 initial={{opacity: 0}}
                 animate={{opacity: 1}}
                 transition={{delay: 0.3}}
                 className="mt-3 text-center">
                    <p className="text-xs text-green-600 font-semibold">✓ In Stock</p>
                </motion.div>
            </div>
        </motion.div>
        </AnimatePresence>
    );
}