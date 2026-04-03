import {Swiper, SwiperSlide} from "swiper/react"
import {Autoplay} from "swiper/modules"
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { motion } from "framer-motion";
import { useStoreContext } from "../ShopComponent/context/StoreContext";
import { Product } from "../ShopComponent/types/product";
import top4 from "../Assests/image/top4.jpg"
import top1 from "../Assests/image/top3.jpg"
import top3 from "../Assests/image/top2.jpg"
import shoe2 from "../Assests/image/shoe5.jpg"
import shoe4 from "../Assests/image/shoe2.jpg"
import pant2 from "../Assests/image/pant3.jpg"
import pant4 from "../Assests/image/pant4.jpg"
import leggings2 from "../Assests/image/legging4.jpg"
import leggings3 from "../Assests/image/legging5.jpg"
import hoodie1 from "../Assests/image/hoodie1.jpg"
import hoodie6 from "../Assests/image/hoodie8.jpg"
import hoodie5 from "../Assests/image/hoodie6.jpg"


type sellersProp = {
 product: Product;
}



export function BestSellers({product}: sellersProp){
    const {addToCart} = useStoreContext();
    
    const handleAddToCart = () => {
        addToCart(product);
    };

    return(
        <motion.div 
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="inline-block rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-neutral-900 group cursor-pointer">
         <div className="h-70 sm:h-80 overflow-hidden rounded-t-lg relative">
            <img loading="lazy" 
            src={product.image}
            alt={product.name}
             className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"/>
            <div className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">BEST</div>
         </div>
         <div className="py-4 px-4 bg-gradient-to-b from-neutral-800 to-neutral-900 rounded-b-lg">
            <p className="text-sm text-start text-neutral-300 font-medium capitalize mb-2 group-hover:text-white transition-colors duration-200">{product.name}</p>
            <div className="flex justify-between items-center">
             <p className="text-xl font-bold text-white">${product.price}</p>
             <motion.button
             onClick={handleAddToCart}
             whileHover={{ scale: 1.1 }}
             whileTap={{ scale: 0.95 }}
             className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors duration-200"
             title="Add to cart">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                 <path d="M3 1a1 1 0 011-1h12a1 1 0 011 1v2h4a1 1 0 110 2h-1.22l1.6 10.138A6 6 0 0015.56 19H4.44a6 6 0 01-5.88-5.862L1.22 5H.5a1 1 0 110-2h4V1z"/>
               </svg>
             </motion.button>
            </div>
         </div>
        </motion.div>
    );
}

export default function SellerSwiper(){
    const bestSellers: Product[] = [
        {id: 1, name: "athletic top", price: 78, image: top4, category: "Top"},
        {id: 2, name: "athletic leggings", price: 98, image: leggings3, category: "Legging"},
        {id: 3, name: "athletic hoodie", price: 120, image: hoodie5, category: "Hoodie"},
        {id: 4, name: "athletic shoe", price: 200, image: shoe2, category: "Shoe"},
        {id: 5, name: "athletic pants", price: 122, image: pant2, category: "Pants"},
        {id: 6, name: "athletic top", price: 78, image: top1, category: "Top"},
        {id: 7, name: "athletic shoe", price: 200, image: shoe4, category: "Shoe"},
        {id: 8, name: "athletic hoodie", price: 116, image: hoodie6, category: "Hoodie"},
        {id: 9, name: "athletic leggings", price: 95, image: leggings2, category: "Legging"},
        {id: 10, name: "athletic pants", price: 122, image: pant4, category: "Pants"},
        {id: 11, name: "athletic top", price: 78, image: top3, category: "Top"},
        {id: 12, name: "athletic hoodie", price: 118, image: hoodie1, category: "Hoodie"}
    ];

    return(
        <motion.div 
        initial={{opacity: 0, y: 30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once: true}}
        className="relative py-8 sm:py-12">
           <div className="mb-8">
             <h2 className="heading2 text-2xl sm:text-4xl font-bold text-gray-900 mb-2">Best Sellers</h2>
             <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"></div>
           </div>
           <Swiper
        modules={[Autoplay]}
              autoplay={{delay: 3000, disableOnInteraction: false}}
              pagination={{
                type: "progressbar"
              }}
              loop={true}
              breakpoints={{
                320: {
                    slidesPerView: 1,
                    spaceBetween: 16
                },
                425: {
                    slidesPerView: 2,
                    spaceBetween: 16
                },
                640: {
                    slidesPerView: 2,
                    spaceBetween: 16
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 16
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16
                }
              }}
              spaceBetween={16}
              className="h-[349px] sm:h-[420px] w-auto px-2"
              
        >
        {bestSellers.map((product) => (
            <SwiperSlide key={product.id}>
                <BestSellers product={product}/>
            </SwiperSlide>
        ))}
        </Swiper>
        
        </motion.div>
    );
}