import { easeInOut } from "motion"
import * as motion   from "motion/react-client"
import React from 'react'
import Navbar1 from '../Navbar1/page'
import Slider1 from "../Slider1"





const page = () => {
  return (
    <>
    <Navbar1 />
      <h1 className='translate-y-20 translate-x-140 -z-10 text-amber-300 text-3xl'>About</h1>
        <motion.div className=" h-full w-screen ">
          <video
                    src="campfire.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '10', height: '10' }}
                >
                    Your browser does not support the video tag.
                </video>
        </motion.div>
       
      
       <Slider1 />
       
       
       
       
       
       
       
       

        
      
      
    </>
  )
}

export default page
