import React from "react";
import { Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

export const Content = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-24 mx-130">
          {/* Top Button */}
      <button className="mb-10 rounded-full border border-slate-200 bg-slate-50 px-6 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
        For freelancers, studios, and agencies
        <span className="ml-2">&gt;</span>
      </button>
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