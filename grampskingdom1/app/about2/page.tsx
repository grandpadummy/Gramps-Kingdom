"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Link from "next/link"
import Image from "next/image"
import Navbar from "../Navbar"

const page = () => {
  return (
    <>
    <Navbar />
    <div className=' text-amber-300 translate-y-25 translate-x-140
      hover:text-white transition-colors  '>
        <Link href="/about1" className=' text-amber-300 translate-x-140
      hover:text-white transition-colors  ' >About1</Link>
    </div>
     <motion.img src="gorilla.jpg" alt="paradise"
                height="100%" width="100%" 
                initial={{ opacity:0 }}
                animate={{ opacity:[0,.2,.4,.6,.8,1] }}
                transition={{ duration:5, ease:easeInOut }} />
    </>
  )
}

export default page
