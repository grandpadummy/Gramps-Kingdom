import React from 'react'
import Link from "next/link"
import Image from "next/image"

const Navbar = () => {
  return (
    <nav className='fixed top-0 w-full flex 
    items-end justify-between border-b 
    border-gray-700 bg-black py-1.5   ' >
        <Link href="/" className=' transition duration-100 
        hover:scale-110  '>
            <img src="guitarlogo.jpg" alt="Guitar"
            height="35" width="35" />
        </Link>

        <ul className=' flex gap-10 text-lg  '>
          <Link href="/" className=' text-amber-300 
            hover:text-white transition-colors  ' >Home</Link>
            <Link href="/contact" className=' text-amber-300 
            hover:text-white transition-colors  ' >Contact</Link>
            <Link href="/products" className=' text-amber-300 
            hover:text-white transition-colors  ' >Products</Link>
            <Link href="/about" className=' text-amber-300 
            hover:text-white transition-colors  ' >About</Link>
            <Link href="/home" className=' text-amber-300 
            hover:text-white transition-colors  ' >Atwoods</Link>
        </ul>

    </nav>
  )
}

export default Navbar
