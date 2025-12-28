"use client"
import { easeInOut } from "motion"
import * as motion from "motion/react-client"
import Image from "next/image"
import React from 'react'

const Test = () => {
    const handleClick = () => {
        alert("This sucks");
    }
  return (
    <div
    className=" flex text-center "
    >
      <motion.button
      initial={{ x:0, y:0 }}
      animate={{ x:550, y:-1000,rotate:3600 }}
      transition={{ duration:25, ease:easeInOut, }}

      className=" text-amber-300 "
      onClick={()=>handleClick}
      >Click me</motion.button>
    </div>
  )
}

export default Test

