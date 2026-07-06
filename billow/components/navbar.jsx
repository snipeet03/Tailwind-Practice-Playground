import React from 'react'
import Image from "next/image"


export const Navbar = () => {
  return (
    <div className= 'flex justify-between items-center px-1 mx-50 my-6 '>

        <Image 
            src = "/logo.png"
            alt = " logo"
            width={120}
            height={120}
            draggable = {false}
        />

        <button className="px-3 py-1.5 rounded-full  bg-sky-950 text-white text-sm font-bold focus:ring-2 focus:ring-blue-400 hover:shadow-xl transition duration-200">
  Join Waitlist
</button>
    </div>
  )
}


