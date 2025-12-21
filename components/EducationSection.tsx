import React, { useState } from 'react';
import { Brain, Layers, Globe, Compass, ChevronDown, ChevronUp, Key } from 'lucide-react';

const conceptsList = [
  { name: "Aesthetics", desc: "The appreciation of beauty and artistic expression." },
  { name: "Change", desc: "The transformation of people, objects, or environments over time." },
  { name: "Communication", desc: "The exchange of information, thoughts, and feelings." },
  { name: "Communities", desc: "Groups of people united by proximity, interest, or values." },
  { name: "Connections", desc: "Links between people, objects, ideas, and systems." },
  { name: "Creativity", desc: "The ability to generate new ideas and forms of expression." },
  { name: "Culture", desc: "Shared patterns of beliefs, values, and behaviors." },
  { name: "Development", desc: "The process of growth, progress, and improvement." },
  { name: "Form", desc: "The structure and organization of an object or idea." },
  { name: "Global Interactions", desc: "Reciprocal connections and effects between global entities." },
  { name: "Identity", desc: "Characteristics that define a person or group." },
  { name: "Logic", desc: "The reasoning and principles governing valid thought." },
  { name: "Perspective", desc: "The position from which something is observed or interpreted." },
  { name: "Relationships", desc: "Connections and associations between properties, objects, or people." },
  { name: "Systems", desc: "Sets of interdependent parts functioning as a whole." },
  { name: "Time, Place, Space", desc: "Physical and temporal dimensions where events occur." },
];

const ConceptCard = ({ title, icon: Icon, children }: { title: string, icon: any, children?: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 shadow-lg shadow-black/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-800 rounded-lg text-indigo-400 ring-1 ring-white/10">
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">{title}</h3>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
      </button>
      <div 
        className={`px-6 text-slate-400 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="pt-4 border-t border-slate-800">
          {children}
        </div>
      </div>
    </div>
  );
};

export const EducationSection: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-16">
      
      {/* Intro */}
      <div className="text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full"></div>
        <h2 className="relative text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-teal-200 mb-6">
          Concept-Based Learning
        </h2>
        <p className="relative text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Discover how to transform education by shifting thinking from the factual to the conceptual, creating deep and transferable connections.
        </p>
      </div>

      {/* 16 Key Concepts Grid */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 justify-center mb-8">
          <Key className="w-6 h-6 text-teal-400" />
          <h3 className="text-2xl font-bold text-slate-200">The 16 Key Concepts (MYP)</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {conceptsList.map((c, i) => (
            <div key={i} className="group relative bg-slate-800/50 hover:bg-slate-800 p-4 rounded-xl border border-slate-700/50 hover:border-teal-500/30 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:to-teal-500/5 rounded-xl transition-all"></div>
              <h4 className="font-bold text-slate-200 mb-2 text-sm group-hover:text-teal-300 transition-colors">{c.name}</h4>
              <p className="text-xs text-slate-500 leading-snug">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Accordions */}
      <section className="space-y-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-200 mb-2">Model Foundations</h3>
          <p className="text-slate-500">The Structure of Knowledge by Lynn Erickson and Lois Lanning</p>
        </div>

        <ConceptCard title="Structure of Knowledge" icon={Layers}>
          <p className="mb-3 leading-relaxed">
            The model distinguishes between <strong className="text-indigo-300">Knowledge</strong> (facts and specific topics) and <strong className="text-teal-300">Understanding</strong> (concepts and generalizations). 
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm mt-4">
            <li><strong className="text-slate-300">Facts:</strong> Specific data, non-transferable.</li>
            <li><strong className="text-slate-300">Topics:</strong> Organizing categories for facts.</li>
            <li><strong className="text-slate-300">Concepts:</strong> Timeless, universal, and abstract mental ideas (e.g., Change, Systems).</li>
            <li><strong className="text-slate-300">Generalizations:</strong> Statements expressing a deep relationship between two or more concepts.</li>
          </ul>
        </ConceptCard>

        <ConceptCard title="Intellectual Synergy" icon={Brain}>
          <p className="leading-relaxed">
            Deep learning occurs when factual thinking (lower level) and conceptual thinking (higher level) interact. Facts provide the base for building concepts, and concepts provide the meaning to retain facts.
          </p>
        </ConceptCard>

        <ConceptCard title="Transfer" icon={Globe}>
          <p className="leading-relaxed">
            The ultimate goal is <strong className="text-teal-300">transfer</strong>. When a student understands a concept (e.g., "Power corrupts"), they can apply that understanding to new situations, times, or places they have never studied before.
          </p>
        </ConceptCard>

        <ConceptCard title="Concept-Based Inquiry" icon={Compass}>
          <p className="mb-4 text-slate-400">Guiding questions are key to directing thinking:</p>
          <div className="grid gap-3">
            <div className="bg-slate-950/50 p-3 rounded border-l-2 border-slate-500">
              <span className="font-semibold text-slate-300 block mb-1">Factual</span>
              <span className="text-sm">Ask for facts. (What is...?)</span>
            </div>
            <div className="bg-slate-950/50 p-3 rounded border-l-2 border-indigo-500">
              <span className="font-semibold text-indigo-300 block mb-1">Conceptual</span>
              <span className="text-sm">Explore relationships and broad ideas. (How does power influence...?)</span>
            </div>
            <div className="bg-slate-950/50 p-3 rounded border-l-2 border-teal-500">
              <span className="font-semibold text-teal-300 block mb-1">Debatable</span>
              <span className="text-sm">Promote perspectives and critical judgment. (Is power always corrupting?)</span>
            </div>
          </div>
        </ConceptCard>
      </section>
    </div>
  );
};