import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { StarIcon } from "./icons/star";

import star from '../assets/star.png'
interface NavBarItem {
  label: string;
  link: string;
}

export function NavBar({ items, setDark }: { items: NavBarItem[], setDark:()=>void }) {
    const [isDark, setIsDark]= useState(false)
  return (
    <div>
    <div className="relative flex gap-6 py-1 px-1 rounded-4xl bg-background text-foreground border-foreground border ">
        {items.map((item) => (
            <NavLink
            key={item.link}
            to={item.link}
            className={({ isActive }) =>
                `relative px-2 py-1 transition-colors ${
                isActive ? "text-background" : "text-foreground"
                }`
            }
            >
            {({ isActive }) => (
                <>
                {isActive && (
                    <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-4xl bg-foreground shadow-glow"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                )}
                <span className="relative z-10 ">{item.label}</span>
                </>
            )}
            </NavLink>
            ))}
            <div className="flex justify-center items-center overflow-hidden relative w-10 rounded-full"
                onClick={()=>{
                    setIsDark(!isDark)
                    setDark()
                }}>
                <motion.div 
                className="bg-amber-500 w-5 h-5 rounded-4xl shadow-[0_0_0px_rgba(255,255,255,0.6)]"
                
                animate = {{
                     boxShadow: isDark
                                ? "0 0 10px rgba(255,255,255,0.9)" // glow ON
                                : "0 0 0px rgba(0,0,0,0)" 
                            
                }}
                transition={{ease:"easeIn", duration:0.3, delay:0.4}}
                >
                </motion.div>
                <motion.div 
                initial={{top:-40, right:-30 , opacity:0}}
                animate={{top:isDark?6:-40,right:isDark?10:-30, opacity:isDark?1:0}}
                className="absolute z-10 bg-black w-5 h-5 rounded-4xl"
                transition={{ease:"easeIn",duration:0.3}}
                >
                </motion.div>
                <motion.div 
                initial={{top:1, right:5 , opacity:0, scale:0}}
                animate={{ opacity:isDark?1:0,scale:isDark?1:0 }}
                className="absolute z-10 "
                transition={{delay:isDark?0.4:0.1,duration:isDark?0.4:0.1}}
                >
                    <img src="https://i.postimg.cc/L67hQ0S6/image-removebg-preview.png" alt="star" className="w-4 h-4"/>
                </motion.div>
            </div>
        </div>
    </div>
  );
}
