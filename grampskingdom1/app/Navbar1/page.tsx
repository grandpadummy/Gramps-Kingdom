"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Link from "next/link"
import Image from 'next/image'



const Navbar1 = () => {
  return (
    <nav className=' top-0 w-full flex 
    items-end justify-between border-b 
    border-gray-700 bg-black py-1.5   ' >
      <Link href="/" className=' text-amber-300 
            hover:text-white transition-colors  ' >
             <Image src="/guitarlogo.jpg"
                height="40"
                width="40"
                alt='guitar' />
 
            </Link>
        <Link href="/" className=' transition duration-100 
        hover:scale-110  '>
          <h4 className=" text-amber-300 text-xl -translate-y-2 ">Grandpas Kingdom</h4>
        </Link>

        <ul className=' flex gap-10 text-lg  '>
          <motion.div className=" h-10 w-10 translate-y-3 ">
            <motion.video
            initial={{ scale:1,}}
            animate={{ scale:2,}}
            transition={{ duration: 1, ease: easeInOut, repeat: Infinity, repeatType: "reverse" }}
                    src="campfirelogo.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '40', height: '40' }}
                >
                    Your browser does not support the video tag.
                </motion.video>
          </motion.div>
          
          <Link href="/home" className=' text-amber-300 
            hover:text-white transition-colors  ' >Home</Link>

            <Link href="/skills" className=' text-amber-300 
            hover:text-white transition-colors  ' >Skills</Link>

            <Link href="/inyourbag" className=' text-amber-300 
            hover:text-white transition-colors  ' >In Your Bag</Link>

            <Link href="/coolstuff" className=' text-amber-300 
            hover:text-white transition-colors  ' >Cool Stuff</Link>

            <Link href="/references" className=' text-amber-300 
            hover:text-white transition-colors  ' >References</Link>

            <Link href="/about3" className=' text-amber-300 
            hover:text-white transition-colors  ' >About</Link>

            <Link href="/contactred" className=' text-amber-300 hover:text-white transition-colors  ' >Contact</Link>

            

        </ul>

    </nav>
  )
}

export default Navbar1
