"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Camera, BrainCircuit, ActivitySquare } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Simple staggered pop-in for comic panels
    gsap.fromTo(
      ".comic-panel-anim",
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: "back.out(1.5)" }
    );
    
    gsap.fromTo(
      headlineRef.current,
      { rotateZ: -5, scale: 0.8 },
      { rotateZ: 0, scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" }
    );
  }, []);

  return (
    <section 
      ref={containerRef}
      className="max-w-7xl mx-auto py-12 px-6 flex flex-col gap-12 relative"
    >
      {/* Title Header Panel */}
      <div className="comic-panel-anim relative bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_#111827] rotate-[-1deg] text-center z-10 w-full mb-8">
        <div className="absolute top-0 left-0 w-full h-4 bg-[#FBBF24] border-b-4 border-black border-dashed"></div>
        <h1 
          ref={headlineRef}
          className="font-['Bangers',_var(--font-bangers)] text-7xl md:text-9xl tracking-wider text-[#E11D48] mt-4"
          style={{ 
             WebkitTextStroke: '2px #111827', 
             textShadow: '6px 6px 0px #FBBF24' 
          }}
        >
          NUTRIPULSE
        </h1>
        <p className="font-sans font-black text-2xl uppercase tracking-widest mt-4 bg-[#111827] text-white inline-block px-4 py-1">
          Issue #1: The AI Awakening
        </p>
        
        {/* The Action Burst */}
        <div className="absolute -top-8 -right-4 bg-[#10B981] text-white border-4 border-black rounded-full w-24 h-24 flex items-center justify-center font-['Bangers'] text-2xl shadow-[4px_4px_0px_0px_#111827] rotate-[15deg] animate-pulse">
          POW!
        </div>
      </div>

      {/* Main Comic Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-7xl mt-4">
        
        {/* Hero Left Panel: The Scanner Gadget */}
        <div className="comic-panel-anim md:col-span-8 bg-[#FDFBF7] border-4 border-black shadow-[8px_8px_0px_0px_#111827] p-6 relative flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-4">
            <h2 className="font-['Bangers'] text-4xl tracking-wide uppercase text-black">
               The Vision Scanner Gadget
            </h2>
            <div className="bg-[#E11D48] text-white px-3 py-1 font-bold border-2 border-black flex items-center gap-2">
              <Camera size={20} /> ON
            </div>
          </div>
          <div className="flex-1 bg-white border-4 border-black flex flex-col items-center justify-center min-h-[300px] relative">
             <div className="absolute inset-4 border-4 border-dashed border-[#10B981] opacity-50 flex items-center justify-center">
                <p className="font-['Bangers'] text-5xl text-[#10B981] opacity-80 rotate-[-10deg]">SCAN FOOD HERE!</p>
             </div>
          </div>
          <Link href="/scanner" className="block mt-6">
            <button className="w-full bg-[#FBBF24] hover:bg-[#F59E0B] text-black border-4 border-black font-black text-xl uppercase py-4 shadow-[4px_4px_0px_0px_#111827] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-100 flex items-center justify-center gap-3">
               <ActivitySquare size={28} /> Activating Vision...
            </button>
          </Link>
        </div>

        {/* Hero Right Panel: The AI Coach Sidekick */}
        <div className="comic-panel-anim md:col-span-4 flex flex-col gap-6">
          <div className="bg-[#10B981] text-black border-4 border-black shadow-[6px_6px_0px_0px_#111827] p-6 relative flex-1">
             <h3 className="font-['Bangers'] text-3xl tracking-wide uppercase mb-4 text-white" style={{ WebkitTextStroke: '1px #111827' }}>
               Gemini Coach
             </h3>
             <div className="relative bg-white border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_#111827] mb-6">
                <p className="font-sans font-bold text-lg">
                  "Greeting subject! Your metabolic baseline is strong, but macros detect a minor protein deficit. Chat with me to refuel!"
                </p>
                <div className="absolute -bottom-6 left-8 w-6 h-6 bg-white border-r-4 border-b-4 border-black rotate-45"></div>
             </div>
             
             <div className="flex justify-start items-center mt-12 gap-4">
                <div className="w-20 h-20 bg-white border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_#111827]">
                  <BrainCircuit size={40} className="text-[#10B981]" />
                </div>
                <Link href="/coach">
                  <div className="font-black hover:bg-[#E11D48] hover:text-white transition-colors cursor-pointer text-xl bg-white border-4 border-black px-3 py-1 shadow-[4px_4px_0px_0px_#111827]">
                    Begin Transmission...
                  </div>
                </Link>
             </div>
          </div>
        </div>

      </div>

      {/* Feature Strip Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
         <Link href="/canvas" className="block h-full cursor-pointer">
           <div className="comic-panel-anim h-full bg-[#FBBF24] border-4 border-black p-6 shadow-[6px_6px_0px_0px_#111827] hover:-translate-y-2 transition-transform">
              <h4 className="font-['Bangers'] text-3xl text-black">Macro Canvas</h4>
              <div className="mt-4 bg-white border-2 border-black h-24 flex items-center p-2 font-bold text-xl uppercase">
                 Drag 'n Drop Ingredients into the panel!
              </div>
           </div>
         </Link>

         <Link href="/habits" className="block h-full cursor-pointer">
           <div className="comic-panel-anim h-full bg-[#3B82F6] border-4 border-black p-6 shadow-[6px_6px_0px_0px_#111827] hover:-translate-y-2 transition-transform">
              <h4 className="font-['Bangers'] text-3xl text-white" style={{ WebkitTextStroke: '1px #111827' }}>Habit Heatmap</h4>
              <div className="mt-4 bg-white border-2 border-black h-24 flex items-center p-2 font-bold text-lg uppercase leading-tight">
                 Watch your 52-week streak glow like radiation!
              </div>
           </div>
         </Link>
         
         <div className="comic-panel-anim h-full bg-[#E11D48] border-4 border-black p-6 shadow-[6px_6px_0px_0px_#111827] hover:-translate-y-2 transition-transform">
            <h4 className="font-['Bangers'] text-3xl text-white" style={{ WebkitTextStroke: '1px #111827' }}>Clinical Vault</h4>
            <div className="mt-4 bg-white border-2 border-black h-24 flex items-center p-2 font-bold text-lg uppercase leading-tight">
               100% Medically Sourced USDA Databases.
            </div>
         </div>
       </div>

    </section>
  );
}
