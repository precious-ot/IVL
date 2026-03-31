import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import performance2 from "../Assests/image/performance1.jpg"
import performance1 from "../Assests/image/performance2.jpg"
import { error } from "console";


export default function Subscribe(){
    const [email, setEmail] = useState("");
    const [success, setSuccess] = useState(false);
    const [message, setMessage] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!email){
            return;
        } 

        const savedEmails = JSON.parse(localStorage.getItem("subscribers") || "[]");
        const updatedEmails = [...savedEmails, email];

        localStorage.getItem( JSON.stringify(updatedEmails));
        setEmail("")
        setSuccess(true);
        setMessage(true)
    }
    return(
        <div className="relative grid sm:grid-cols-2 sm:max-w-2xl md:max-w-3xl  mx-auto place-items-center gap-5 bg-neutral-100 rounded-lg text-start">
           <div className="w-full">
            <img src={performance2} className="w-full h-80 object-cover object-top rounded-t-lg sm:rounded-tr-none sm:rounded-s-lg"/>
           </div>
           <div className="px-4">
            <h1 className="text-neutral-900 text-4xl font-bold mb-3">Stay in touch</h1>
            <p className="text-neutral-700 text-sm font-medium">Subscribe to our newsletter and receive an exclusive 10% discount on your first purchase.</p>
           <form className="pt-5" onSubmit={handleSubmit}>
            {!success && (
                <>
            <input type="email" value={email} required className="focus:outline-none bg-neutral-300 placeholder:font-medium placeholder:text-sm placeholder:text-neutral-400 w-full rounded-sm px-2 py-2 " placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)}/>
             <div className="py-5">  
                 <motion.button
            type="submit"
            whileHover={{scale:1.05}}
            whileTap={{scale:0.95}}
            className="bg-neutral-900 w-full text-neutral-100 py-3 px-4 rounded-full"
            >Subscribe</motion.button>
            </div>
            </>
            )}
            {success && (
                <div className="flex gap-2 place-items-center text-green-600 text-xl font-medium py-8">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                           </svg>
                           <span>Thank you for subscribing!</span>
                        </div>
            )}
           </form>
           
           </div>
           <AnimatePresence>
           {message && (
                <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0}}
                transition={{duration: 0.4}}
                 className="flex bg-white fixed bottom-0 right-0 shadow-xl/50 rounded-lg mb-10 max-w-3xl mx-10 z-60">
                  
                  <div className="hidden sm:inline-block ">
                    <img src={performance1} className="h-80 w-80 object-cover rounded-s-lg object-top" alt="subscribe"/>
                  </div>
                    <div className=" pb-8 pt-5 px-8 relative">
                        <div className="">
                        <button onClick={() => setMessage(false)} className="absolute top-0 right-0 text-neutral-700 cusor-pointer pb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" fill="currentColor" className="bi bi-x" viewBox="0 0 16 16">
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                            </svg>
                        </button>
                        </div>
                        <div className="place-self-center">
                        <h1 className="text-neutral-900 text-4xl font-bold mb-5 text-shadow-md/20">Unlock 10% Off Your First Buy!</h1>
                        <div className="flex gap-2 place-items-center text-green-600 text-medium mb-5">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                           </svg>
                           <span>Thank you for subscribing!</span>
                        </div>
                        <p className="text-neutral-700 text-md font-medium">Subscribe to our newsletter and receive an exclusive 10% discount on your first purchase.</p>
                    </div>
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
        </div>
    );
}