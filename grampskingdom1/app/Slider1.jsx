"use client"
import React from 'react'
import Marquee from "react-fast-marquee";
import Fullmoon from "../public/fullmoon.jpg"
import Guitar1 from "../public/guitar1.jpg"
import * as motion from "motion/react-client"
import Carousel from "./Carousel"





const Slider1 = () => {
  return (
    <>

       
        
        <Marquee
            className=' text-amber-300 -translate-y-135 text- text-3xl ' 
            >
            Welcome to Atwood Outdoors 1974 .....
            I am the founder and your host Red.....
            Please feel free to explore our 
            website and any questions or comments are 
            welcome on our Contact page..... Thank you for 
            visiting us and enjoy your stay.....Don't forget to 
            visit our You Tube page for more content on our Contact page.....
        </Marquee>
        <Carousel />

    </>

  )
}

export default Slider1


{/*import React from 'react'

const Marquee = () => {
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
    <div className=' container mx-auto '>
      <div className=' border '>
        <div>
            {image1.map((image, index)=>{
                return <img src={image} />
            })}
        </div>
      </div>
    </div>
  )
}

export default Marquee*/}

