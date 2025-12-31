import { easeInOut, } from "motion"
import Link from "next/link"
import * as motion   from "motion/react-client"
import React from 'react'
import Navbar1 from '../Navbar1/page'


const page = () => {
  return (
    <>

    <Navbar1 />
      <h1 className='translate-y-10 translate-x-140 text-amber-300 text-3xl'>Contact</h1>
      <h1 className='translate-y-20 translate-x-140 text-amber-300 text-3xl'>

      </h1>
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
                <Link href="https://www.youtube.com/@atwoodoutdoors1974" className=' text-amber-300 text-3xl 
                hover:text-white '> <h1 className=" -translate-y-140 translate-x-115 ">Visit Our YouTube Page</h1></Link>
        </motion.div>

        
      
      
    </>
  )
}

export default page


{/*<h1 className=" translate-y-20 -translate-x-65 ">Our YouTube Channel</h1>
<h1 className=" translate-y-23 -translate-x-105 "> https://www.youtube.com/@atwoodoutdoors1974</h1>*/}