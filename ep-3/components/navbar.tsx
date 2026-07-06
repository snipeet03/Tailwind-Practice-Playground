import React from 'react'
import Image from 'next/image'
import Link from "next/link";


export const Navbar = () => {
 
    const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];
    return ( 

    <div className = " flex rounded-full justify-between bg-white items-center px-3 py-2 border border-neutral-200  shadow-add mx-50">
         <Image 
            src = "https://ui.aceternity.com/logo.png"
            alt= "logo"
            height={40}
            width={40}
            className='rounded-full'
        />

        <div className="flex items-center gap-2 text-sm text-neutral-500 mr-10">
  {links.map((link, index) => (
    <Link className=" hover:text-neutral-900" href={link.href} key={index}>
      {link.name}
    </Link>
   ))}
</div>
    </div>

  
  )
}
