import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Share2, Info, BookOpen } from 'lucide-react';

// -----------------------------------------------------------------------------
// AREA FOR YOU TO EDIT
// This is your content database. Add as many concepts as you like.
// -----------------------------------------------------------------------------
const influenceTopics = [
  {
    day: 1,
    concept: "Reciprocity",
    definition: "The obligation to give back what you have received from others.",
    application: "Give first. Offer a small favor, piece of information, or gift before asking for something in return. It creates a psychological debt.",
    source: "Cialdini, Influence"
  },
  {
    day: 2,
    concept: "The Curse of Knowledge",
    definition: "Once we know something, we find it hard to imagine what it was like not to know it.",
    application: "When pitching an idea, strip away the jargon. Use concrete analogies (schema) to anchor new ideas to things your audience already understands.",
    source: "Heath Brothers, Made to Stick"
  },
  {
    day: 3,
    concept: "Social Proof",
    definition: "We view a behavior as more correct in a given situation to the degree that we see others performing it.",
    application: "Don't say 'Our product is great.' Say '98% of MBA students use this product.' Highlight the herd behavior you want them to join.",
    source: "Cialdini, Influence"
  },
  {
    day: 4,
    concept: "Loss Aversion",
    definition: "The pain of losing is psychologically about twice as powerful as the pleasure of gaining.",
    application: "Frame your negotiation not in terms of what they stand to gain, but what they stand to lose if they don't agree.",
    source: "Kahneman & Tversky"
  },
  {
    day: 5,
    concept: "Authority",
    definition: "People generally follow the lead of credible, knowledgeable experts.",
    application: "Establish your expertise early. Display credentials, or have someone else introduce you and list your accomplishments before you speak.",
    source: "Cialdini, Influence"
  },
  {
    day: 6,
    concept: "Scarcity",
    definition: "Opportunities seem more valuable to us when their availability is limited.",
    application: "Highlight unique benefits and exclusive information. 'This offer ends Friday' or 'I only have two slots left'.",
    source: "Cialdini, Influence"
  },
  {
    day: 7,
    concept: "Consistency",
    definition: "Once we make a choice or take a stand, we encounter personal and interpersonal pressures to behave consistently with that commitment.",
    application: "Get small, voluntary, public commitments first. 'Do you care about the environment?' -> 'Will you sign this petition?' -> 'Will you donate?'",
    source: "Cialdini, Influence"
  }
];

// -----------------------------------------------------------------------------
// APP LOGIC
// -----------------------------------------------------------------------------

export default function App() {
  // State to track the "current" day being viewed
  // We initialize based on the actual day of the year, but allow navigation
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    // Calculate the day of the year (0-365) to select the daily topic
    const start = new Date(currentDate.getFullYear(), 0, 0);
    const diff = currentDate - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Use modulo operator (%) to loop through the topics if we run out of unique ones
    setCurrentIndex(dayOfYear % influenceTopics.length);
  }, []);

  const topic = influenceTopics[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % influenceTopics.length);
    // Artificially advance the date for the visual effect
    const nextDay = new Date(currentDate);
    nextDay.setDate(currentDate.getDate() + 1);
    setCurrentDate(nextDay);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + influenceTopics.length) % influenceTopics.length);
    const prevDay = new Date(currentDate);
    prevDay.setDate(currentDate.getDate() - 1);
    setCurrentDate(prevDay);
  };

  // Format date for display
  const monthName = currentDate.toLocaleString('default', { month: 'short' }).toUpperCase();
  const dayNum = currentDate.getDate();
  const dayName = currentDate.toLocaleString('default', { weekday: 'long' });

  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4 font-sans text-slate-800">
      
      {/* Header Info */}
      <div className="mb-8 text-center opacity-80">
        <h1 className="text-xl font-bold tracking-widest text-stone-600 uppercase">MBA Influence</h1>
        <p className="text-sm italic">Daily Concepts for Behavior Change</p>
      </div>

      {/* The Calendar Card */}
      <div className="relative w-full max-w-md bg-white rounded-lg shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
        
        {/* Top "Tear Off" Section */}
        <div className="bg-red-600 h-24 flex items-center justify-between px-6 relative">
           {/* Perforation holes visual */}
           <div className="absolute top-0 left-0 w-full h-2 bg-stone-200 opacity-20" style={{backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
           
           {/* Date Display */}
           <div className="text-white text-center leading-none">
             <div className="text-xl font-bold tracking-widest opacity-90">{monthName}</div>
             <div className="text-5xl font-extrabold">{dayNum}</div>
           </div>

           <div className="text-white text-right opacity-90">
             <div className="text-sm font-medium uppercase tracking-wide">{dayName}</div>
             <div className="text-xs opacity-75">Topic #{currentIndex + 1}</div>
           </div>
        </div>

        {/* Content Body */}
        <div className="p-8 pb-12 bg-white relative">
          {/* Paper Texture Overlay (Subtle) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`}}></div>

          <div className="relative z-10">
            {/* The Main Concept */}
            <div className="mb-8 text-center border-b-2 border-stone-100 pb-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2 leading-tight">
                {topic.concept}
              </h2>
              <div className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center justify-center gap-1">
                <BookOpen size={12} />
                {topic.source}
              </div>
            </div>

            {/* The Definition */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Info size={16} /> Definition
              </h3>
              <p className="text-lg leading-relaxed text-slate-700 font-serif italic">
                "{topic.definition}"
              </p>
            </div>

            {/* The Prescription / Application */}
            <div className="bg-stone-50 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="text-sm font-bold text-stone-500 uppercase tracking-wider mb-2">
                Actionable Prescription
              </h3>
              <p className="text-base text-slate-800 font-medium">
                {topic.application}
              </p>
            </div>
          </div>
        </div>

        {/* Footer / Controls */}
        <div className="bg-stone-100 p-4 flex justify-between items-center text-stone-500 border-t border-stone-200">
          <button 
            onClick={handlePrev}
            className="p-2 hover:bg-stone-200 rounded-full transition-colors flex items-center gap-1 text-sm font-semibold hover:text-slate-800"
          >
            <ChevronLeft size={18} /> Prev
          </button>
          
          <button 
             onClick={() => alert("Simulating 'Share to Socials' - Great for Viral Loops!")}
             className="p-2 hover:bg-stone-200 rounded-full text-stone-400 hover:text-red-500 transition-colors"
          >
            <Share2 size={18} />
          </button>

          <button 
            onClick={handleNext}
            className="p-2 hover:bg-stone-200 rounded-full transition-colors flex items-center gap-1 text-sm font-semibold hover:text-slate-800"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="mt-8 text-stone-400 text-xs text-center max-w-xs">
        <p>This project is a personal distillation of course concepts designed to influence future behavior.</p>
      </div>
    </div>
  );
}
