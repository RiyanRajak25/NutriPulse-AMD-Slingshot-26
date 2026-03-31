"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Brain } from 'lucide-react';

export default function CoachPage() {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', content: string }[]>([
    { role: 'ai', content: "GREETINGS HUMAN! I am your Gemini Nutrition Subroutine. My logs show you have a 3-day macro deficit. What fuel are you planning today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    // Mock AI streaming response logic
    setTimeout(() => {
       setIsTyping(false);
       let reply = "Processing statement: '"+ currentInput + "'... ";
       if (currentInput.toLowerCase().includes('pizza')) {
          reply += "WARNING: Pizza detected. Recommended action: Ensure crust is thin-crust and add a side of broccoli for fibrous equilibrium!";
       } else if (currentInput.toLowerCase().includes('protein')) {
          reply += "EXCELLENT. Protein is essential for muscular regeneration. Consume 30g minimum per meal.";
       } else {
          reply += "Analysis complete. Keep hydration levels optimal and monitor your caloric intake strictly.";
       }
       setMessages(prev => [...prev, { role: 'ai', content: reply }]);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6 min-h-screen flex flex-col h-[90vh]">
      <div className="flex items-center gap-4 mb-6 shrink-0">
        <Link href="/" className="comic-button-accent comic-button">
          <ArrowLeft size={24} className="mr-2" /> BASE
        </Link>
        <div className="flex items-center gap-4 bg-[#10B981] p-3 border-4 border-black shadow-[4px_4px_0px_0px_#111827] rotate-[1deg]">
            <Brain size={48} className="text-white" />
            <h1 className="font-['Bangers'] text-5xl text-white" style={{ WebkitTextStroke: '1px #111827' }}>
              GEMINI DIRECT LINK
            </h1>
        </div>
      </div>

      <div className="flex-1 comic-panel bg-[#FDFBF7] flex flex-col p-6 overflow-hidden relative border-t-8 border-t-[#FBBF24]">
        
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto space-y-8 pr-4 mb-6 font-sans font-bold text-lg leading-relaxed">
            {messages.map((m, i) => (
               <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'ai' ? (
                     <div className="max-w-[80%] speech-bubble bg-[#10B981] text-white border-4 border-black border-l-8 border-l-[#111827]">
                        {m.content}
                     </div>
                  ) : (
                     <div className="max-w-[70%] speech-bubble bg-[#FBBF24] text-black border-4 border-black !border-r-8 !border-r-[#E11D48] relative">
                         {m.content}
                         {/* Override tail for user bubble */}
                         <div className="absolute -bottom-[22px] right-4 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-black"></div>
                         <div className="absolute -bottom-[15px] right-6 w-0 h-0 border-l-[15px] border-l-transparent border-t-[15px] border-t-[#FBBF24] z-10"></div>
                     </div>
                  )}
               </div>
            ))}

            {isTyping && (
               <div className="flex justify-start">
                  <div className="speech-bubble bg-[#10B981] text-white text-2xl font-black font-['Bangers'] tracking-widest animate-pulse border-4 border-black">
                     CALCULATING...
                  </div>
               </div>
            )}
            <div ref={endRef} />
        </div>
        
        {/* Input */}
        <form onSubmit={handleSend} className="relative mt-auto shrink-0 flex gap-4">
            <input 
               type="text" 
               className="flex-1 p-4 border-4 border-black text-xl font-bold font-sans ring-0 focus:outline-none focus:ring-4 focus:ring-[#E11D48] shadow-[4px_4px_0px_0px_#111827]"
               placeholder="Transmit message to AI..."
               value={input}
               onChange={e => setInput(e.target.value)}
               disabled={isTyping}
            />
            <button 
               type="submit" 
               disabled={isTyping}
               className="bg-[#E11D48] text-white comic-button py-2 px-6 flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_0px_#111827] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#111827] active:shadow-none"
            >
               <Send size={28} />
            </button>
        </form>

      </div>
    </div>
  );
}
