
import React from 'react'

export const Hero = () => {
  return (
        <div className = "my-40  flex w-full  flex-col items-center" >

            <h1 className=" text-7xl font-bold tracking-tight max-w-2xl text-center leading-tight bg-clip-text text-transparent bg-linear-to-b  from-neutral-50 to-neutral-500">
                Unleash the power of intuitive finance</h1>
            <p className="text-neutral-500 max-w-3xl mx-auto text-center mt-10 text-xl selection-bg-white" >
                lorem ipsum dolor <span className="text-primary"> sit amet </span> adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit.<span className="text-primary">  Quisquam, </span> quod.
            </p> 

            <div className = " flex justify-center mt-8">
                <button className= " relative cursor-pointer rounded-xl border border-neutral-700 px-4 py-2 text-white" > 
                    <div className=" via-primary absolute inset-x-0 -bottom-px h-px w-full  bg-linear-to-r from-transparent to-transparent"></div>
                    Join Waitlist </button>
            </div>
        </div>
  )
}
