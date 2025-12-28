"use client"
import { useRef } from 'react'
import mountain1 from '../public/mountain1.jpg'


import Image from 'next/image'
import { useScroll, useTransform, motion } from 'motion/react'

const ZoomParallax = () => {
    const container = useRef(null);
const { scrollYProgress } = useScroll({
    target:container,
    offset:['start start', 'end end']
})

const scale4 = useTransform(scrollYProgress, [0,1], [0,4]) 



    
    

          return(
            <div ref={container}
             className="container">
              <div className="sticky"></div> )
                    
            

 
          
            return (
                  <div ref={container}
                  className="container">
                  <div className="sticky"></div>
                        <div  className="element">
                          <motion.div style={{ scale:scale4 }} 
                          className="img-container">
                            <Image src={mountain1}
                              fill
                              alt='mountain'
                              />
                              </motion.div>
                        </div>
                        <motion.h1
                            className='z-10 left-4 text-yellow-300 text-3xl translate-x-[0.0001vw] '
                            initial={{y:0  }}
                            animate={{ y:-315, x:0 }}
                            transition={{ duration: 20, ease: "easeInOut" }}
                            >
                              <div>
                                <motion.h1
                                className=' flex items-center justify-center w-full'
                                initial={{ opacity:0, y:0 }}
                                animate={{ opacity:[0,0.3,0.5,1], scale:[0,0,0,0,0,0,0,0,0,1,1.5,2,2.5,3,3,2.5,2,1.5,1,.5,0,.5,1], y:[-10,0] }}
                                transition={{ duration:20, ease:"easeInOut" }}
                                >Gramps Kingdom</motion.h1>
                              </div>
                            </motion.h1>
                    </div>
                    
            </div>
    )

    
}

export default ZoomParallax


/*<div ref={container}
     className="container">
      <div className="sticky"></div>*/