import {Swiper, SwiperSlide} from "swiper/react"
import {Autoplay, Pagination} from "swiper/modules"
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { motion } from "framer-motion";
import React, { useState } from "react"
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

type imageProp = React.ImgHTMLAttributes<HTMLImageElement>;

type sellersProp = {
 image: imageProp;
 name: string;
 price: number;
 className: string;
}


export function BestSellers({image, name, price, className}: sellersProp){
    return(
        <div className="inline-block  shadow-lg/50 rounded-md">
         <div className=" h-70 sm:h-80 rounded-t-lg">
            <img {...image} className={`h-full object-cover ${className}`}/>
         </div>
         <div className="py-3 flex px-3 bg-neutral-800 rounded-b-md">
        <p className="text-sm text-start text-neutral-200 font-medium grow-1 capitalize">{name}</p>
         <p className="text-lg text-neutral-200 font-medium ">${price}</p>
         </div>
        </div>
    );
}

export default function SellerSwiper(){
    const[key, setKey] = useState<number>(0);
    return(
        <motion.div 
        initial={{opacity: 0, y: 30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once: true}}
        className="relative">
           <Swiper
        modules={[Autoplay]}
              autoplay={{delay: 3000, disableOnInteraction: false}}
              pagination={{
                type: "progressbar"
              }}
              loop={true}
              breakpoints={{
                320: {
                    slidesPerView: 1
                },
                425: {
                    slidesPerView: 2,
                    spaceBetween: 12
                },
                640: {
                    slidesPerView: 2
                },
                768: {
                    slidesPerView: 3
                },
                1024: {
                    slidesPerView: 4
                }
              }}
              spaceBetween={8}
              className="h-[349px] sm:h-[400px] w-auto"
              onChange={() => setKey(prev => prev + 1)}
        >
        <SwiperSlide>
            <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: top4, alt: ""}} name="athletic top" price={78}/>
          </SwiperSlide>
          <SwiperSlide>
            <BestSellers className="w-70 bg-center border-2 border-neutral-300 rounded-t-lg" image={{src: leggings3, alt: ""}} name="athletic leggings" price={98}/>
            </SwiperSlide>
            <SwiperSlide>
              <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: hoodie5, alt: ""}} name="athletic hoodie" price={120}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: shoe2, alt: ""}} name="athletic shoe" price={200}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-auto border-2 border-neutral-300 rounded-t-lg" image={{src: pant2, alt: ""}} name="athletic pants" price={122}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: top1, alt: ""}} name="athletic top" price={78}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: shoe4, alt: ""}} name="athletic shoe" price={200}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: hoodie6, alt: ""}} name="athletic hoodie" price={116}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: leggings2, alt: ""}} name="athletic leggings" price={95}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-auto border-2 border-neutral-300 rounded-t-lg" image={{src: pant4, alt: ""}} name="athletic pants" price={122}/>
            </SwiperSlide>
            <SwiperSlide>
                <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: top3, alt: ""}} name="athletictop" price={78}/>
            </SwiperSlide>
            <SwiperSlide>
            <BestSellers className="w-70 border-2 border-neutral-300 rounded-t-lg" image={{src: hoodie1, alt: ""}} name="athletic hoodie" price={118}/>
        </SwiperSlide>
        </Swiper>
        
        </motion.div>
    );
}