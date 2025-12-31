import React from 'react'
import Navbar1 from '../Navbar1/page'







const page = () => {
  return (
    <>

     <Navbar1 />

      <h1 className=' text-amber-300 translate-y-20 
      translate-x-110 text-3xl '>
        Atwood Outdoors 1974
      </h1>
      <video
                    src="campfire.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', height: '100%' }}
                >
                    Your browser does not support the video tag.
                </video>
    </>
  )
}

export default page
