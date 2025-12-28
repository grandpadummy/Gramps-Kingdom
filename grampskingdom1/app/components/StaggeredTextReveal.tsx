import * as motion from "motion/react-client"
import Image from '../public/fullmoon.jpg'
import React from 'react'

const text = "Gramps Kingdom Welcomes You Home.........Enjoy Your Journey!!!"
const staggerVaiants = {
  hidden:{opacity:0},
  visible:{opacity:1},
}

const StaggeredTextReveal = () => {
  return (
    <>
          <motion.h1
          className=" text-4xl font-bold bg-linear-to-r from-purple-400 
          via-pink-450 to-yellow-500 bg-clip-text text-transparent absolute top-0 left-0 
          translate-x-10 translate-y-10 "
      
          initial="hidden"
          animate="visible"
          transition={{ duration:10, }}
          variants={{ visible: {
            transition: {staggerChildren: 0.3}
          } }}
          >
            {text.split("").map((char, index) =>(
              <motion.span key={index} variants={staggerVaiants} >{char}</motion.span>
            ))}
          </motion.h1>

         <motion.img
         className=" rounded-full translate-y-4 -translate-x-8 "
        src ={'fullmoon.jpg'}
        initial={{opacity:0, scale:.5, y:0 }}
        animate={{opacity:[0.1,0.3,0.5,1,0.5,0.3,0.1,0,0.3,0.5,0.7,1,0.5,0.3,0], rotate:[5000, 360],scale: [0.35,0.45,0.45,0.45,.35,0],y:[-45,-60,-60,-60,-70], x:-20,z:-10}}
        transition={{duration:20, }} 
        />

           
    </>
  )
}

export default StaggeredTextReveal


/*bg-linear-to-r from-purple-400 via-pink-500 to-yellow-500 bg-clip-text text-transparent
<motion.img
        src ={'fullmoon.jpg'}
        initial={{opacity:1}}
        animate={{opacity:0, z:-10}}
        transition={{duration:2}} 
        />*
        import Image from '../public/fullmoon.jpg'
        */


