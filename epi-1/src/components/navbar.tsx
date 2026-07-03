import Image from "next/image";
import Link from "next/link";
import React from "react";


export const Navbar = () => {
const links = [
  {
    title: "Founders",
    href: "/founders",
  },
  {
    title: "Guide",
    href: "/guide",
  },
  {
    title: "Docs",
    href: "/docs",
  },
  {
    title: "Pricing",
    href: "/pricing",
  },
  {
    title: "Log In",
    href: "/login",
  },
];

    return (
        <div className="flex items-center justify-between h-11 py-4 px-4 gap-100">
            <Link href = "/">
            <Image  
                draggable= {false}
                loading="lazy"
                src = "/logo.svg"
                height={70}
                width={70}
                alt="logo"
                />
            </Link>
         
            <div className=" flex items-end gap-10 ">
                 {links.map((link, index) => (
                <Link key={index} href={link.href} className="text-black font-medium hover:text-neutral-600 transition-duration-200">
                {link.title}
            </Link>        
      ))}  
         </div>
        
        </div>  

    
    


  );
}