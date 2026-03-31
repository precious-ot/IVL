import {Swiper, SwiperSlide} from "swiper/react"
import {Navigation} from "swiper/modules"
import '../App.css'; 
import 'swiper/css';
import 'swiper/css/navigation';
import { motion } from "framer-motion";
import React, { useState } from "react"
import tee1 from "../Assests/image/training-tee1.jpg"
import tee2 from "../Assests/image/training-tee2.jpg"
import legging1 from "../Assests/image/training-leggings1.jpg"
import legging2 from "../Assests/image/training-leggings2.jpg"
import support1 from "../Assests/image/support-bra1.jpg"
import support2 from "../Assests/image/support-bra2.jpg"
import sportTop1 from "../Assests/image/sport-top1.jpg"
import sportTop2 from "../Assests/image/sport-top2.jpg"
import running1 from "../Assests/image/running-top1.jpg"
import running2 from "../Assests/image/running-top2.jpg"
import performance1 from "../Assests/image/performance1.jpg"
import performance2 from "../Assests/image/performance2.jpg"
import longSleeve1 from "../Assests/image/long-sleeve1.jpg"
import longSleeve2 from "../Assests/image/long-sleeve2.jpg"
import athleticShort1 from "../Assests/image/athletic-short1.jpg"
import athleticShort2 from "../Assests/image/athletic-short2.jpg"


type releaseProp = {
    image1: string;
    image2: string;
    name: string;
    price: string;
}

export function Release({image1, image2, name, price}: releaseProp){
    const [hovered, setHovered] = useState<boolean>(false)

    return(
        <div className="bg-neutral-300 inline-block rounded-md shadow-lg/20">
           <div
           onMouseEnter={() => setHovered(true)}
           onMouseLeave={() => setHovered(false)}
           className="h-full relative"
           >
            <motion.img className="h-70 sm:h-100 w-full sm:w-full rounded-t-md" src={hovered ? `${image1}` : `${image2}`} 
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{duration:0.3}}
            />
            <div className="absolute top-0  me-3 mt-3 right-0 text-neutral-200 rounded-md uppercase text-[12px] font-bold bg-blue-800 px-2 py-1">New</div>
            </div> 
            <div className="py-3 text-start px-3 grid gap-2">
        <p className="text-sm text-start text-neutral-900 font-medium grow-1 capitalize">{name}</p>
         <p className="text-lg text-neutral-900 font-medium ">${price}</p>
         </div>
        </div>
    )
}

export default function NewRelease() {
    return(
        <motion.div
        initial={{opacity: 0, y: 30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}
      viewport={{once: true}}
        className="mySwiper relative"
        >
        <Swiper
        modules={[Navigation]}
           navigation={true}
                      breakpoints={{
                        320: {
                            slidesPerView: 1
                        },
                         425: {
                            slidesPerView: 2,
                            spaceBetween: 12
                        },
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 15
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 15
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 15
                        }
                      }}

                      
                      className="h-[400px] sm:h-[500px]"
        >
        <SwiperSlide>
          <Release image1={legging1} image2={legging2} name="High-Waist Training Leggings" price="49.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={performance1} image2={performance2} name="Ribbed Performance Leggings" price="58.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={running1} image2={running2} name="Athletic Running Top" price="61.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={support1} image2={support2} name="Full-Support Sports Bra" price="42.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={sportTop1} image2={sportTop2} name="Breathable Running Crop Top" price="44.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={athleticShort1} image2={athleticShort2} name="Quick-Dry Athletic Shorts" price="28.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={tee1} image2={tee2} name="Soft Blend Training Tee" price="29.00"/>   
        </SwiperSlide>
        <SwiperSlide>
          <Release image1={longSleeve1} image2={longSleeve2} name="Cool-Touch Long Sleeve Crop" price="52.00"/>   
        </SwiperSlide>
        </Swiper>
        </motion.div>
    )
}