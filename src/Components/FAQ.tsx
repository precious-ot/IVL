import { useState } from "react";
import { motion } from "framer-motion";

type AccordionItem = {
    title: string;
    content: string;
}

const data:AccordionItem[] = [
    {
        title: "Can I exchange items purchased online in-store?",
        content: "Yes, items purchased online can be exchanged in-store within 30 days of purchase. Ensure the items are unworn, with original tags attached, and bring your online receipt."
    },
    {
        title: "How long does delivery typically take?",
        content: "Standard delivery usually takes 5-7 business days. Express shipping options are available at checkout for faster delivery."
    },
    {
        title: "How do I care for my activewear",
        content: "To maintain the quality and longevity of your activewear, we recommend washing in cold water with like colors, using a gentle cycle, and laying flat to dry. Avoid using bleach or fabric softeners."
    },
    {
        title: "Do you ship internationally",
        content: "Yes, we offer international shipping to several countries. All international orders can be tracked using the link provided in the shipment confirmation email."
    },
    {
        title: "what materials are used in the FlexFit technology",
        content: "FlexFit is a proprietary blend of elastane, polyester, and select fibers, designed for optimal stretch, durability, and comfort."
    }
]
   

export default function Accordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    };

    return(

    <div className="text-start text-neutral-800 space-y-4 ">
       {data.map((item, index) => {
        const isOpen = openIndex === index;
        return(
        <motion.div key={index}
        layout
        className={` rounded-xl shadow-lg/20 hover:bg-neutral-500 hover:text-neutral-200 transition ${
            isOpen ? "bg-neutral-500 text-neutral-200" : "bg-neutral-300"
        }`}
        >
            <button onClick={() => toggleAccordion(index)} className="w-full text-start hover: flex justify-between p-4 font-semibold">
                <span>{item.title}</span>
                <motion.span
                animate={{rotate: isOpen? 180 : 0}}
                transition={{duration: 0.3}}
                ><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-caret-down-fill" viewBox="0 0 16 16">
                 <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                 </svg></motion.span>
            </button>

            {isOpen && (
                <motion.div
                layout
                initial={{opacity:0}}
                animate={{opacity:1}}
                transition={{duration: 0.3}}
                 className="p-4 border-t">
                    {item.content}
                </motion.div>
            )}
        </motion.div>
        );
       })}
    </div>
    )
}