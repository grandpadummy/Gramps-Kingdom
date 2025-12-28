"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Link from "next/link"
import Image from "next/image"
import Navbar from "../Navbar"
import Navbar1 from "../Navbar1/page"


const page = () => {
  return (
    <>
    <Navbar1 />

          <div className=' text-amber-300 flex items-center translate-y-25  '>
       <Link href="/" className=' text-amber-300 translate-x-140
      hover:text-white transition-colors  ' >About2</Link>
        </div>
         <motion.img src="fullmoon.jpg" alt="guitar"
            height="100%" width="100%" 
            initial={{ opacity:0 }}
            animate={{ opacity:[0,.2,.4,.6,.8,1] }}
            transition={{ duration:5, ease:easeInOut }} />
    
            <img src="pic1.jpg" alt="pic1"
            height="470px"
            width="1250px"></img>
      
    </>
  )
}

export default page
