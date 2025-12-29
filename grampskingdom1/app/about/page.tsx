"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Link from "next/link"
import Image from "next/image"
import Sidebar1 from '../components/Sidebar1'

const page = () => {
  return (
    <>
    <Sidebar1 />
    <div className=" translate-y-20 ">
      <div className=" text-amber-300 text-3xl translate-x-100">
          Grandpa Kingdom welcomes you.
          </div >
          <div className=" text-amber-300 text-3xl translate-x-110">
            Below is the link to About 1
          </div>
    </div>
        

        <div className=' text-amber-300 text-3xl flex items-center translate-y-190 '>
       <Link href="/about1" className=' text-amber-300 translate-x-140 
      hover:text-white transition-colors  ' >About 1
      </Link>
        </div>
        
        
         <motion.img src="guitar1.jpg" alt="guitar"
            height="100%" width="100%" 
            initial={{ opacity:0 }}
            animate={{ opacity:[0,.2,.4,.6,.8,1] }}
            transition={{ duration:5, ease:easeInOut }} />

            
    </>
  )
}

export default page
