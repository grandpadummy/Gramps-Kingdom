"use client"
import Image from "next/image"
import { motion, useAnimate, } from "motion/react"
import React from 'react'
import StaggeredTextReveal from './components/StaggeredTextReveal'
import ZoomParallax from './ZoomParallax'
import Campfire from "./components/Campfire"
import Navbar from "./Navbar"
import UseAnimate from "./components/UseAnimate"
import AuroraEffect from "./components/AuroraEffect"
import Sidebar1 from "./components/Sidebar1"










const Home = () => {

  
   
  return (
    <>  
        <Sidebar1 />
    
          <div
          className=" flex items-center justify-center   "
          
          >

          <motion.div
          className=" flex items-center justify-center "
          initial={{ x:-200, y:-60 }}
          animate={{ x:[500,260,]}}
          transition={{ duration: 3, ease: "easeInOut" }}
          >
          <StaggeredTextReveal />
  
          </motion.div>
            
      
            <motion.div
              className=" flex items-center justify-center translate-y-20 translate-x-[-30vw] w-full "
              initial={{ y:10, }}
              animate={{ y:-450, }}>
                <ZoomParallax />
            </motion.div>

          </div>

       
            <motion.div
            
            initial={{ y:-58, opacity:0, }}
            animate={{ y:0, opacity:1 }}
            transition={{ duration:3 }}>
            <h1 className=" text-amber-300 text-3xl translate-x-90 
            translate-y-20 ">
                  Come Visit Atwood Outdoors 1974
            </h1>
            <Campfire />
            </motion.div>

            <UseAnimate /> 

          {/*<AuroraEffect />*/}

          

        

    </>
  )
}

export default Home

/*
   initial={{  opacity: 0, y:0 }}
                  animate={{ opacity: 1, y:-400 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  >
                  */