"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Flame } from 'lucide-react';

export default function HabitsPage() {
  // Generate a mock 52-week (364 days) heatmap
  const weeks = 52;
  const daysPerWeek = 7;
  
  // Randomly assign scores 0-4
  const mockData = Array.from({ length: weeks * daysPerWeek }, (_, i) => {
     // Make the recent weeks (end of array) look better for a "streak" effect
     if (i > 300) return Math.floor(Math.random() * 2) + 3; // 3 or 4
     if (i > 200) return Math.floor(Math.random() * 3) + 2; // 2 to 4
     return Math.floor(Math.random() * 5); // 0 to 4
  });

  const getColorClass = (score: number) => {
    switch (score) {
      case 0: return 'bg-white border-dashed';
      case 1: return 'bg-[#10B981]/20';
      case 2: return 'bg-[#10B981]/50';
      case 3: return 'bg-[#10B981]/80';
      case 4: return 'bg-[#10B981]';
      default: return 'bg-white';
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <Link href="/" className="comic-button-accent comic-button">
            <ArrowLeft size={24} className="mr-2" /> BASE
            </Link>
            <h1 className="font-['Bangers'] text-6xl text-white bg-[#3B82F6] px-4 border-4 border-black shadow-[4px_4px_0px_0px_#111827] rotate-[2deg]">
             HABIT HEATMAP
            </h1>
        </div>
        <div className="flex items-center gap-2 bg-[#E11D48] text-white p-3 border-4 border-black rotate-[-2deg] shadow-[4px_4px_0px_0px_#111827]">
           <Flame size={32} className="animate-pulse text-[#FBBF24]" fill="#FBBF24" />
           <span className="font-['Bangers'] text-4xl mt-1 tracking-wider">64 DAY STREAK!</span>
        </div>
      </div>

      <div className="comic-panel bg-[#FDFBF7] p-8 mt-12 overflow-hidden relative border-t-8 border-t-[#3B82F6]">
         {/* Title Strip */}
         <div className="absolute top-0 left-0 bg-[#3B82F6] text-white font-['Bangers'] text-2xl px-6 py-1 border-b-4 border-r-4 border-black">
            ISSUE 52: THE GLOWING YEAR
         </div>

         <div className="mt-8">
             <div className="flex gap-[2px] overflow-x-auto pb-4 scrollbar-hide">
                {/* Organize into columns of weeks */}
                {Array.from({ length: weeks }).map((_, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-[2px]">
                       {Array.from({ length: daysPerWeek }).map((_, dayIdx) => {
                          const index = weekIdx * daysPerWeek + dayIdx;
                          const score = mockData[index];
                          return (
                              <div 
                                 key={`${weekIdx}-${dayIdx}`}
                                 className={`w-4 h-4 rounded-sm border-[1px] border-black ${getColorClass(score)}`}
                                 title={`Day ${index + 1} - Score: ${score}`}
                              />
                          )
                       })}
                    </div>
                ))}
             </div>
         </div>

         <div className="mt-8 flex items-center justify-end gap-2 font-bold font-sans text-sm uppercase">
            <span>Critical</span>
            <div className="flex gap-[2px]">
               <div className="w-4 h-4 border border-black bg-white"></div>
               <div className="w-4 h-4 border border-black bg-[#10B981]/20"></div>
               <div className="w-4 h-4 border border-black bg-[#10B981]/50"></div>
               <div className="w-4 h-4 border border-black bg-[#10B981]/80"></div>
               <div className="w-4 h-4 border border-black bg-[#10B981]"></div>
            </div>
            <span>Optimal</span>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
         <div className="comic-panel bg-white p-6 relative shadow-[6px_6px_0px_0px_#10B981]">
            <h3 className="font-['Bangers'] text-3xl border-b-4 border-black pb-2 mb-4">WEEKLY SYNOPSIS</h3>
            <p className="font-sans font-bold text-lg leading-relaxed">
               "Subject has maintained pure green status for 9 straight weeks. The metabolic engine is firing at peak efficiency. However, minor drop-offs detected on weekends — beware the Saturday surge!"
            </p>
            <div className="absolute -bottom-4 right-4 bg-[#10B981] text-white comic-button py-1 px-4 text-xl">
               VIEW ARCHIVES
            </div>
         </div>

         <div className="comic-panel bg-[#111827] text-white p-6 relative shadow-[6px_6px_0px_0px_#FBBF24]">
            <h3 className="font-['Bangers'] text-3xl border-b-4 border-[#FBBF24] pb-2 mb-4 text-[#FBBF24]">ACHIEVEMENT UNLOCKED</h3>
            <div className="flex items-center gap-6 mt-4">
               <div className="w-24 h-24 rounded-full border-4 border-[#FBBF24] bg-black flex items-center justify-center relative overflow-hidden">
                  <Flame size={48} className="text-[#E11D48] animate-bounce" fill="#E11D48" />
                  <div className="absolute bottom-0 w-full h-1/2 bg-[#FBBF24]/20 mix-blend-screen pointer-events-none"></div>
               </div>
               <div>
                  <h4 className="font-sans font-black text-2xl uppercase tracking-wider text-white">THE IRON REACTOR</h4>
                  <p className="font-bold text-gray-400 mt-1">Logged protein perfectly for 30 consecutive days.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
