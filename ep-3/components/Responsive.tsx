import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export const Responsive = () => {
  return (
    <div className='flex flex-col sm:flex-row items-center gap-10'>
        <Link href = "/">
            <Image 
                draggable = {false} 
                src = "/images/desktop.jpg"
                alt = "logo"
                width = {50}
                height = {50}
            />
        </Link>
    </div>
  )
}
