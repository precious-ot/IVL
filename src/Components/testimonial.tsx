
import {Swiper, SwiperSlide} from "swiper/react"
import {Autoplay, Pagination} from "swiper/modules"
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import React from "react";
import testi1 from "../Assests/image/testi1.jpg"
import testi2 from "../Assests/image/testi2.jpg"
import testi3 from "../Assests/image/test3.jpg"
import testi4 from "../Assests/image/test4.jpg"
import testi5 from "../Assests/image/testi5.jpg"
import testi6 from "../Assests/image/testi6.jpg"

type ImageProp = React.ImgHTMLAttributes<HTMLImageElement>;

type testimonialProp = {
    title: string;
    name: string;
    describtion: string;
    image: ImageProp;
}

export function TestM({name, describtion, image, title}: testimonialProp){
    return(
        <div className="bg-neutral-200 rounded-lg px-5 pt-8 pb-25 min-[530px]:pb-8   min-[530px]:h-[380px] h-auto w-full relative">
            <div className="flex text-amber-500 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
            </div>
            <h1 className="text-lg font-medium mb-3">{title}</h1>
            <p>{describtion}</p>
            <div>

            
            <div className="flex place-items-center gap-2 absolute bottom-0 pb-5 sm:pb-8 ps-5 left-0">
                <img {...image} alt="testimonial" className="rounded-full w-10 h-10" />
                <p>{name}</p>
            </div>
            </div>
        </div>
    )
}

export default function Testimonial(){
    return(
        <div className="py-10 px-6 sm:px-10 text-start">
            <span className="uppercase text-sm font-medium text-neutral-600">Testimonials</span>
            <h1 className="uppercase text-3xl font-bold text-neutral-800">What do our customers say?</h1>
            <Swiper
            modules={[Autoplay, Pagination]}
           breakpoints={{
                320: {
                    slidesPerView: 1
                },
                530: {
                    slidesPerView: 2
                },
                640: {
                    slidesPerView: 2
                },
                768: {
                    slidesPerView: 2
                },
                1024: {
                    slidesPerView: 3
                },
                1440: {
                    slidesPerView: 4
                }
              }}
            loop={true}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false
            }}
            pagination={{
                clickable: true
            }}
            spaceBetween={20}
            className="mt-15 min-[530px]:h-[410px] max-[530px]:h-[330px] max-[430px]:h-auto inline-box"
            >
           <SwiperSlide>
            <TestM name="Sarah P." describtion="Ever since I started wearing Essence, my gym sessions have felt more energetic and comfortable. The quality and fit are top-notch, and it feels like they were made keeping modern women in mind. Highly recommend!" image={{src: testi1}} title="Love these for the gym!"/>
           </SwiperSlide>
           <SwiperSlide>
            <TestM name="Jessica T." describtion="Essence activewear is a lifesaver. Despite intense workouts, I stay remarkably dry and cool. The sweat-wicking technology is genuinely impressive. These are a must-have in every active woman's wardrobe." image={{src: testi2}} title="Sweat? No Problem!"/>
           </SwiperSlide>
           <SwiperSlide>
            <TestM name="Ava R." describtion="I was skeptical at first, but Essence won me over! Their designs are not only stylish but also functional, providing the perfect balance between fashion and practicality. They've become a staple in my activewear collection." image={{src: testi3}} title="Stylish and Functional"/>
           </SwiperSlide>
           <SwiperSlide>
            <TestM name="Maya L." describtion="Essence isn't just for the gym! I've worn these on hikes, jogs, and even just out and about. They're super comfortable and fashionable at the same time. Truly a win-win." image={{src: testi4}} title="Versatile Beyond Belief"/>
           </SwiperSlide>
           <SwiperSlide>
            <TestM name="Naomi W." describtion="I've had my Essence leggings and tops for months now, and they look just as new as the day I bought them. The fabric, stitching, and elasticity have stood the test of time, and I couldn't be happier." image={{src: testi5}} title="Long-Lasting and Durable"/>
           </SwiperSlide>
           <SwiperSlide>
            <TestM name="Lily K." describtion="Essence makes me feel confident and supported during every workout. The fabrics are soft against the skin, and the fit is just perfect, sculpting without being too tight." image={{src: testi6}} title="Every Workout’s Best Friend"/>
           </SwiperSlide>
            </Swiper>
        </div>
    )
}