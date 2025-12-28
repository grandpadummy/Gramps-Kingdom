"use client"
import * as motion from "motion/react-client"

import React from 'react'

const Carousel = () => {
    const Marquee1 = [
        "fullmoon.jpg",
        "guitar1.jpg",
        "gorilla.jpg",
        "mountain1.jpg",
        "libra.jpg",
        "pic7.jpg",
       
    ]

    const Marquee2 = [
        "fullmoon.jpg",
        "guitar1.jpg",
        "gorilla.jpg",
        "mountain1.jpg",
        "libra.jpg",
        "pic7.jpg",
        
    ]
  return (
    <>
    <div className=' container mx-auto'>
      <div className='flex -translate-y-5 mt-10'>
        <motion.div className=' flex shrink-0 '
        initial={{ x:0, }}
        animate={{ x:"-100%" }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee1.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12  ' src={image} key={index} />
            })}
        </motion.div>
        <motion.div className=' flex shrink-0 '
        initial={{ x:0, }}
        animate={{ x:"-100%" }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee1.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12  ' src={image} key={index} />
            })}
        </motion.div>
        
        
      </div>
    </div>

    <div className=' container mx-auto'>
      <div className='flex -translate-y-130 mt-20'>
        <motion.div className=' flex shrink-0 '
        initial={{ x:"-100%", }}
        animate={{ x:0 }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee2.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12 ' src={image} key={index} />
            })}
        </motion.div>
        <motion.div className=' flex shrink-0 '
        initial={{ x:"-100%", }}
        animate={{ x:0 }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee2.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12  ' src={image} key={index} />
            })}
        </motion.div>
        
        
      </div>
    </div>

    <div className=' container mx-auto'>
      <div className='flex -translate-y-255 mt-20'>
        <motion.div className=' flex shrink-0 '
        initial={{ x:0, }}
        animate={{ x:"-100%" }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee1.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12  ' src={image} key={index} />
            })}
        </motion.div>
        <motion.div className=' flex shrink-0 '
        initial={{ x:0, }}
        animate={{ x:"-100%" }}
        transition={{ duration:50, repeat:Infinity, ease:"linear" }}
        >
            {Marquee1.map((image, index)=>{
                return <img className=' h-50 w-80 pr-12  ' src={image} key={index} />
            })}
        </motion.div>
        
        
      </div>
    </div>
    </>
  )
}

export default Carousel