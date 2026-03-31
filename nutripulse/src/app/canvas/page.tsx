"use client";

import React, { useState } from 'react';
import { DndContext, useDraggable, useDroppable, DragEndEvent } from '@dnd-kit/core';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import gsap from 'gsap';

const AVAILABLE_FOODS = [
  { id: 'f-1', name: 'Chicken Breast', protein: 31, carbs: 0, fat: 3.6 },
  { id: 'f-2', name: 'Brown Rice', protein: 5, carbs: 45, fat: 1.6 },
  { id: 'f-3', name: 'Broccoli', protein: 2.8, carbs: 6, fat: 0.3 },
  { id: 'f-4', name: 'Almonds', protein: 6, carbs: 6, fat: 14 },
];

function DraggableFood({ food }: { food: typeof AVAILABLE_FOODS[0] }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: food.id,
    data: food,
  });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes}
      className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_#111827] cursor-grab active:cursor-grabbing hover:-translate-y-1 transition-transform mb-4 select-none relative z-50 text-center"
    >
      <div className="font-['Bangers'] text-xl tracking-wide">{food.name}</div>
      <div className="text-sm font-bold mt-1 text-slate-600">
        P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
      </div>
    </div>
  );
}

function Plate({ items }: { items: typeof AVAILABLE_FOODS }) {
  const { isOver, setNodeRef } = useDroppable({ id: 'plate' });

  const totalProtein = items.reduce((sum, item) => sum + item.protein, 0);
  const totalCarbs = items.reduce((sum, item) => sum + item.carbs, 0);
  const totalFat = items.reduce((sum, item) => sum + item.fat, 0);
  const totalCalories = items.reduce((sum, item) => sum + (item.protein * 4) + (item.carbs * 4) + (item.fat * 9), 0);

  return (
    <div className="flex flex-col h-full gap-6">
      <div 
        ref={setNodeRef}
        className={cn(
          "flex-1 border-4 border-black border-dashed flex items-center justify-center p-8 transition-colors relative overflow-hidden",
          isOver ? "bg-[#10B981]/20 border-solid" : "bg-white"
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="font-['Bangers'] text-9xl rotate-[-10deg]">DROP ZONE</div>
        </div>

        {items.length === 0 ? (
          <p className="font-['Bangers'] text-3xl text-gray-400 rotate-[-5deg] z-10 text-center">
            DRAG FOOD HERE TO <br/> BUILD YOUR COMIC MEAL!
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 w-full h-full content-start z-10 relative">
             {/* The Burst Animation element is triggered when state length changes */}
             <div className="absolute top-0 right-0 z-20 burst text-[#E11D48] text-5xl font-['Bangers'] shadow-text" style={{display: 'none'}}>BAM! +MACROS</div>
             
             {items.map((item, idx) => (
               <div key={`${item.id}-${idx}`} className="bg-[#FBBF24] border-4 border-black p-4 font-bold text-center shadow-[4px_4px_0px_0px_#111827] rotate-[2deg] hover:rotate-0 transition-transform">
                 {item.name}
               </div>
             ))}
          </div>
        )}
      </div>

      <div className="bg-[#111827] text-white p-6 border-4 border-black relative">
         <div className="absolute -top-4 -left-4 bg-[#E11D48] text-white border-4 border-black px-4 py-1 font-['Bangers'] text-2xl rotate-[-5deg]">
            TOTALS
         </div>
         <div className="grid grid-cols-4 gap-4 mt-2 text-center">
            <div>
               <div className="text-xl font-bold">{Math.round(totalCalories)}</div>
               <div className="text-xs uppercase tracking-widest text-gray-400">KCAL</div>
            </div>
            <div>
               <div className="text-xl font-bold text-[#10B981]">{totalProtein.toFixed(1)}g</div>
               <div className="text-xs uppercase tracking-widest text-[#10B981]">PRO</div>
            </div>
            <div>
               <div className="text-xl font-bold text-[#FBBF24]">{totalCarbs.toFixed(1)}g</div>
               <div className="text-xs uppercase tracking-widest text-[#FBBF24]">CARB</div>
            </div>
            <div>
               <div className="text-xl font-bold text-[#E11D48]">{totalFat.toFixed(1)}g</div>
               <div className="text-xs uppercase tracking-widest text-[#E11D48]">FAT</div>
            </div>
         </div>
         {items.length > 0 && (
           <button className="w-full mt-6 bg-[#10B981] hover:bg-[#059669] text-black font-['Bangers'] tracking-widest text-2xl py-3 border-4 border-black shadow-[4px_4px_0px_0px_#FFFFFF] hover:shadow-none hover:translate-y-1 transition-all">
             LOG THIS MEAL!
           </button>
         )}
      </div>
    </div>
  );
}

export default function MacroCanvasPage() {
  const [plateItems, setPlateItems] = useState<typeof AVAILABLE_FOODS>([]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;
    if (over && over.id === 'plate') {
      const foodData = active.data.current as typeof AVAILABLE_FOODS[0];
      setPlateItems([...plateItems, foodData]);
      
      // Trigger simple pop animation
      gsap.fromTo('.burst', 
         { display: 'block', scale: 0.5, opacity: 0, rotate: -20 },
         { scale: 1.5, opacity: 1, rotate: 10, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 1, onComplete: () => {
             gsap.set('.burst', { display: 'none' })
         }}
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-6 min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="comic-button-accent comic-button">
          <ArrowLeft size={24} className="mr-2" /> BACK
        </Link>
        <h1 className="font-['Bangers'] text-6xl text-black bg-white px-4 border-4 border-black shadow-[4px_4px_0px_0px_#E11D48] rotate-[-1deg]">
          MACRO CANVAS
        </h1>
      </div>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 h-[70vh]">
          {/* Sidebar */}
          <div className="comic-panel p-6 bg-[#FDFBF7] flex flex-col gap-2">
            <h2 className="font-['Bangers'] text-3xl mb-4 border-b-4 border-black pb-2">THE PANTRY</h2>
            {AVAILABLE_FOODS.map(food => (
              <DraggableFood key={food.id} food={food} />
            ))}
          </div>

          {/* Droppable Area */}
          <div className="comic-panel p-6 md:col-span-3 bg-[#E11D48]/5">
            <Plate items={plateItems} />
          </div>
        </div>
      </DndContext>
    </div>
  );
}
