import React from "react";
import { Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

export const Content = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-24 mx-130">
          {/* Top Button
      <button className="mb-10 rounded-full border border-slate-200 bg-slate-50 px-6 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
       For freelancers, studios, and agencies
        <span className="ml-2">&gt;</span>
      </button> */}

        <button className="bg-slate-800 mb-10 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block"> <span className="absolute inset-0 overflow-hidden rounded-full"> <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
         </span> <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 "> 
         <span> 
            
                 For freelancers, studios, and agencies
         </span> <svg fill="none" height="16" viewBox="0 0 24 24" width="16" xmlns="http://www.w3.org/2000/svg" > <path d="M10.75 8.75L14.25 12L10.75 15.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /> </svg> </div> <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" /> </button>


      <h1
        className={`text-8xl tracking-tight leading-none ${instrumentSerif.className}`}
        style={{ fontWeight: 700 }}
      >
        Run On Facts,
        <br />
        Not Guesswork.
      </h1>

      <p className="mt-8 max-w-4xl tracking-tight text-slat-700 font-sm">
        Billow connects your clients, invoices, time, and cash flow, then
        shows you who's profitable, who pays late, and what's actually
        working. No more guessing.
      </p>




     {/* CTA Buttons */}
<div className="mt-5 flex items-center gap-5">
  {/* Primary Button */}
     <button className="px-8 py-2 rounded-full bg-gradient-to-b from-blue-500 to-blue-600 text-white focus:ring-2 focus:ring-blue-400 hover:shadow-xl transition duration-200">
  Join Waitlist
  <span className="leading-none">›</span>
  
</button>

    <button className="px-8 py-2 shadow-[inset_0_0_0_2px_#616467] rounded-full bg-gradient-to-b text-black focus:ring-2 focus:ring-blue-400 hover:shadow-xl transition duration-200">
   Who is it for 
</button>
    
</div>

    </div>
  );
};