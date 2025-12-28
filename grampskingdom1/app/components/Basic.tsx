"use Client"
import React from 'react'
import { useAnimate } from 'motion/react';
import { button } from 'motion/react-client';



const Basic = () => {

    const [ scope, animate ] = useAnimate();

const handleAnimate = async () => {
   {/*} alert("Gramps");*/}
    {/*animate("#target", {opacity:0} )*/}
    await animate("#target", { x: 150 } )
    await animate("#target", { y: 150, rotate:"360deg" }, { duration:0.5 } )
    await animate("button", {rotate:"180deg"}, ) 
    await animate("#target", { x: -350, rotate:"720deg", }, { duration:0.5 } )
    await animate("button", {rotate:"360deg"}, ) 

    
};

  return (
    <>
      <div ref={scope}>
        <div id='target' className=' h-24 w-24 bg-violet-500 ' >

        </div>
            <button onClick={handleAnimate}
            className=' mt-4 rounded-md 
            bg-slate-500 px-4 py 2 font-bold text-white '>
                Click Me
            </button>
            
      </div>
    </>
  )
}

export default Basic


