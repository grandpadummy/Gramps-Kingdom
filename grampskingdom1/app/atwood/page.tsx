"use client"
import { easeInOut } from "motion"
import { motion }  from "motion/react"
import React from 'react'
import Image from "next/image"
import Navbar1 from "../Navbar1/page"


const page = () => {
  return (
    <>
        <Navbar1 />
        <div className=" text-amber-300 translate-y-20 " >
                <a href="/home" className=' text-amber-300 translate-x-140 hover:text-white transition-colors z-10  ' >
                    <h3 className=" translate-x-120 text-3xl ">Atwoods Outdoors 1974</h3>
                </a>
                <video
                    src="campfire.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', height: '100%' }}
                >
                    Your browser does not support the video tag.
                </video>
        </div>
           
       
        

        
    </>    
        
  )
}

export default page



        {/*<video
            src="campfire.mp4"
            autoPlay
            muted
            loop
            playsInline
            style={{ width: '100%', height: '50%' }}
        >
            Your browser does not support the video tag.
        </video>*/}

