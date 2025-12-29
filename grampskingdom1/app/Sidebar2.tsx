"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { IoMdArrowForward, IoMdArrowBack } from "react-icons/io";
import Link from "next/link";


const sidebarVariants = {
  open: { x: 0, opacity: 1, scale: 1 },
  closed: { x: "-100%", opacity: 0, scale: 0.8 },
};

const backdropVariants = {
  open: { opacity: 0.6 },
  closed: { opacity: 0 },
};

const containerVariants = {
  open: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0,
    },
  },
};

const itemVariants = {
  open: { opacity: 1, y: 0, scale: 1 },
  closed: { opacity: 0, y: -20, scale: 0.95 },
};

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    
    <div className="relative">
      <motion.div
        className="fixed inset-0 bg-gray-800"
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={backdropVariants}
        transition={{ duration: 0.3 }}
        onClick={() => setIsOpen(false)}
      />

      <motion.div
        className="fixed inset-0 left-0 w-64 bg-gray-900 shadow-lg mt-20"
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={sidebarVariants}
        transition={{ duration: 0.3 }}
      >
        <div className="p-4">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 z-10 p-2 bg-gray-800
             text-white rounded-full focus:outline-none "
          >
            <IoMdArrowBack className="h-6 w-6" />
          </button>
          <ul className="mt-8 space-y-4">
            <li>
              <Link href="/home" className='text-amber-300 
                hover:text-white transition-colors'>Home</Link>
            </li>
            <li>
              <Link href="/skills" className='text-amber-300 
                hover:text-white transition-colors'>Contact</Link>
            </li>
            <li>
              <Link href="/inyourbag" className='text-amber-300 
                hover:text-white transition-colors'>Products</Link>
            </li>
            <li>
              <Link href="/coolstuff" className='text-amber-300 
                hover:text-white transition-colors'>About</Link>
            </li>
            <li>
              <Link href="/references" className='text-amber-300 
                hover:text-white transition-colors'>Atwoods</Link>
            </li>
            <li>
              <Link href="/about3" className=' text-amber-300 
                hover:text-white transition-colors  ' >About</Link>
            </li>
            <li>
              <Link href="/contactred" className=' text-amber-300 hover:text-white transition-colors  ' >Contact</Link>
            </li>
          </ul>
        </div>
      </motion.div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-4 left-4 z-10 p-2 bg-gray-800
         text-white rounded-full focus:outline-none"
      >
        {isOpen ? (
          <IoMdArrowBack className="h-6 w-6" />
        ) : (
          <IoMdArrowForward className="h-6 w-6" />
        )}
      </button>
    </div>
  );
};

export default Sidebar;



