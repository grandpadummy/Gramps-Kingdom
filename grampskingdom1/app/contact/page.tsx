"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Navbar from "../Navbar"
import Sidebar1 from "../components/Sidebar1"

const page = () => {
  return (
    <>
    <Sidebar1 />
    <div className=' text-amber-300 text-3xl translate-y-25 translate-x-140
      hover:text-white transition-colors  '>
      Contact
    </div>
     <motion.img src="pic7.jpg" alt="paradise"
                height="100%" width="100%" 
                initial={{ opacity:0 }}
                animate={{ opacity:[0,.2,.4,.6,.8,1] }}
                transition={{ duration:5, ease:easeInOut }} />
    </>
  )
}

export default page
