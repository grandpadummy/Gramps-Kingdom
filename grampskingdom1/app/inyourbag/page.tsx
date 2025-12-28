import { easeInOut } from "motion"
import * as motion   from "motion/react-client"
import React from 'react'
import Navbar1 from '../Navbar1/page'

const page = () => {
  return (
    <>
    <Navbar1 />
      <h1 className='translate-y-20 translate-x-140 text-amber-300 text-3xl'>In Your Bag</h1>
        <motion.div className="w-screen">
          <video
                    src="inyourbag.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '30', height: '10' }}
                >
                    Your browser does not support the video tag.
                </video>
        </motion.div>

        
      
      
    </>
  )
}

export default page