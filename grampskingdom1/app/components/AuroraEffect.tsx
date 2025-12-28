"use client"

import { motion, useMotionTemplate, useMotionValue, animate, easeInOut, easeIn } from "motion/react"
import React, { useEffect } from 'react'

const AuroraEffect = () => {
    const COLORS = ["#FFFF00", "#FFA500", "#800080", "#FF00FF" ];
    const color = useMotionValue(COLORS[0]);
    const backgroundImage = useMotionTemplate
     `radial-gradient(125% 100% at 50% 0%, #2E8B57 50% , ${color})`

     useEffect(() =>{
        animate(color, COLORS, { 
            ease: 'easeInOut',
            duration:8,
            repeat:Infinity,
            repeatType:"mirror",
     })
     }, [])
  return (
    <motion.section 
            style={{
                backgroundImage 
            }}
            className=' relative grid min-h-screen 
            place-content-center overflow-hidden bg-gray-950 
            p-4 py-24 text-gray-200 '
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ duration:15, ease:easeIn }}
            >
      
    </motion.section>
  )
}

export default AuroraEffect