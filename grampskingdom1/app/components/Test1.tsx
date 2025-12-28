"use client"
import Image from "next/image"
import { motion, useAnimate, } from "motion/react"
import React from 'react'
import StaggeredTextReveal from './StaggeredTextReveal'
import ZoomParallax from '../ZoomParallax'
import Sidebar from "./Sidebar"
import Campfire from "./Campfire"





const Test1 = () => {

  
   
  return (
    <>
      
      <Sidebar />
          <div
          className=" flex items-center justify-center   "
          
          >

          <motion.div
          className=" flex items-center justify-center "
          initial={{ x:-200, }}
          animate={{ x:[500,260,]}}
          transition={{ duration: 3, ease: "easeInOut" }}
          >
      <StaggeredTextReveal />
          </motion.div>
            
      
            <motion.div
              className=" flex items-center justify-center translate-y-20 translate-x-[-30vw] w-full "
              initial={{ y:0, }}
              animate={{ y:-450, }}>
                <ZoomParallax />
            </motion.div>

          </div>

       
            <motion.div
            initial={{ y:58, opacity:0, }}
            animate={{ y:58, opacity:1 }}
            transition={{ duration:30 }}>
            
            <Campfire />
            </motion.div>
            
              
           
         

    </>
  )
}

export default Test1

/*
   initial={{  opacity: 0, y:0 }}
                  animate={{ opacity: 1, y:-400 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  >
                  */