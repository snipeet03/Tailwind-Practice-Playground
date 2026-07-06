import Image from "next/image";
import {  Navbar }   from "../components/navbar"
import { Content  } from "../components/Content";
import { Batch } from  "../components/Batch"

export default function Home() {
  return (
        <div className = " "> 
            
                <Navbar />
          
                <Content />
        </div>
  );
}
