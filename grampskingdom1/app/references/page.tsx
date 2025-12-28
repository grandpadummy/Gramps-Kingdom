import { easeInOut } from "motion"
import * as motion   from "motion/react-client"
import React from 'react'
import Navbar1 from '../Navbar1/page'

const page = () => {
  return (
    <>
    <Navbar1 />
      <h1 className='translate-y-20 translate-x-140 text-amber-300 text-3xl'>References</h1>
        <motion.div className=" h-full w-screen ">
          <video
                    src="references.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '10', height: '10' }}
                >
                    Your browser does not support the video tag.
                </video>
        </motion.div>

        
      
      
    </>
  )
}

export default page