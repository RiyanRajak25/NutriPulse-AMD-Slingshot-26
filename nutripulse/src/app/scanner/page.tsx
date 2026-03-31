"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Camera, ScanLine, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import gsap from 'gsap';

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<null | any>(null);

  const handleScan = () => {
    setScanning(true);
    setResult(null);

    // Mock an AI vision duration latency of 2s
    setTimeout(() => {
        setScanning(false);
        setResult({
            label: "CHICKEN TIKKA KEBAB",
            confidence: "98.5%",
            calories: 450,
            protein: 42,
            carbs: 8,
            fat: 16
        });

        // Trigger action burst
        gsap.fromTo('.scan-result', 
           { scale: 0.8, opacity: 0, rotationX: 45 },
           { scale: 1, opacity: 1, rotationX: 0, duration: 0.5, ease: "back.out(1.5)" }
        );
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6 min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="comic-button-accent comic-button">
          <ArrowLeft size={24} className="mr-2" /> BASE
        </Link>
        <h1 className="font-['Bangers'] text-5xl md:text-6xl text-white bg-[#111827] px-4 border-4 border-black shadow-[4px_4px_0px_0px_#FBBF24] rotate-[1deg]">
          Ocular AI Scanner
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Gadget Viewport panel */}
        <div className="comic-panel p-6 bg-[#E11D48] relative">
            <h2 className="font-['Bangers'] text-4xl text-white mb-4" style={{ WebkitTextStroke: '1px #111827' }}>
                TARGET LOCK
            </h2>
            <div className="relative border-4 border-black bg-black h-[400px] w-full flex items-center justify-center overflow-hidden">
                {/* Simulated Camera Feed / Grid */}
                <div className="absolute inset-0 bg-[#10B981]/20" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                
                {/* Target reticle crosshairs */}
                <div className="w-16 h-16 border-t-4 border-l-4 border-white absolute top-8 left-8" />
                <div className="w-16 h-16 border-t-4 border-r-4 border-white absolute top-8 right-8" />
                <div className="w-16 h-16 border-b-4 border-l-4 border-white absolute bottom-8 left-8" />
                <div className="w-16 h-16 border-b-4 border-r-4 border-white absolute bottom-8 right-8" />

                <div className="z-10 text-[#10B981] flex flex-col items-center">
                   <div className={cn("transition-transform duration-[2000ms]", scanning ? "scale-150 rotate-[360deg] text-[#FBBF24]" : "")}>
                     <Camera size={64} />
                   </div>
                   {scanning && <div className="font-['Bangers'] text-2xl mt-4 animate-pulse uppercase tracking-wider text-[#FBBF24]">Analyzing Threat...</div>}
                </div>

                {scanning && (
                    <div className="absolute top-0 left-0 w-full h-2 bg-[#FBBF24] opacity-80 animate-bounce shadow-[0_0_20px_#FBBF24]"></div>
                )}
            </div>
            
            <button 
                onClick={handleScan}
                disabled={scanning}
                className="w-full mt-6 bg-[#FBBF24] hover:bg-[#F59E0B] text-black border-4 border-black font-black text-2xl uppercase py-4 shadow-[4px_4px_0px_0px_#111827] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] disabled:opacity-50 disabled:cursor-not-allowed transition-all stretch"
            >
                {scanning ? <span className="flex items-center justify-center gap-2"><ScanLine className="animate-spin" /> EXECUTING SCAN</span> : 'FIRE SCANNER!'}
            </button>
        </div>

        {/* Results Panel */}
        <div className="flex flex-col gap-6">
            {!result ? (
                <div className="comic-panel h-full bg-[#10B981] flex flex-col items-center justify-center text-center p-8">
                    <AlertTriangle size={80} className="text-white mb-4" />
                    <h3 className="font-['Bangers'] text-3xl text-white" style={{ WebkitTextStroke: '1px #111827' }}>
                        WAITING FOR TARGET UPLOAD
                    </h3>
                    <p className="font-bold text-lg mt-4 text-[#111827] bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#111827]">
                        Initiate scan to reveal nutritional intelligence.
                    </p>
                </div>
            ) : (
                <div className="scan-result comic-panel h-full bg-[#FDFBF7] flex flex-col p-6 border-l-8 border-l-[#E11D48]">
                    <div className="bg-[#E11D48] text-white border-4 border-black p-3 mb-6 shadow-[4px_4px_0px_0px_#111827] rotate-[1deg]">
                        <h2 className="font-['Bangers'] text-4xl uppercase tracking-wider mb-1">{result.label}</h2>
                        <div className="font-bold flex items-center justify-between">
                            <span>MATCH CONFIDENCE</span>
                            <span className="bg-black text-[#10B981] px-2 font-mono">[{result.confidence}]</span>
                        </div>
                    </div>

                    <h3 className="font-['Bangers'] text-3xl mb-4 border-b-4 border-black pb-2">CLINICAL DATA</h3>
                    
                    <div className="space-y-4 font-bold text-xl uppercase">
                        <div className="flex justify-between border-b-2 border-dashed border-gray-400 pb-2">
                           <span>KCAL (ENERGY)</span>
                           <span className="text-3xl font-black">{result.calories}</span>
                        </div>
                        <div className="flex justify-between border-b-2 border-dashed border-gray-400 pb-2">
                           <span className="text-[#10B981]">PROTEIN (BUILDER)</span>
                           <span className="text-3xl font-black text-[#10B981]">{result.protein}g</span>
                        </div>
                        <div className="flex justify-between border-b-2 border-dashed border-gray-400 pb-2">
                           <span className="text-[#FBBF24]">CARBS (FUEL)</span>
                           <span className="text-3xl font-black text-[#FBBF24]">{result.carbs}g</span>
                        </div>
                        <div className="flex justify-between pb-2">
                           <span className="text-[#E11D48]">FAT (RESERVE)</span>
                           <span className="text-3xl font-black text-[#E11D48]">{result.fat}g</span>
                        </div>
                    </div>

                    <button className="comic-button-green comic-button mt-auto w-full text-2xl" onClick={() => setResult(null)}>
                        CLEAR MEMORY BANK
                    </button>
                </div>
            )}
        </div>

      </div>
    </div>
  );
}
