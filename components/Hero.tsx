
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-400 uppercase bg-indigo-400/10 rounded-full border border-indigo-400/20">
              Open for Opportunities
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Crafting Insights from <span className="text-indigo-500">Data</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
              Hi, I'm <span className="text-white font-semibold">{PERSONAL_INFO.firstName}</span>. I bridge the gap between complex datasets and actionable business decisions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-xl shadow-indigo-600/20">
                View My Projects
              </a>
              <a href="#contact" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-bold transition-all">
                Let's Talk
              </a>
            </div>
          </div>
          <div className="relative hidden md:block">
             <div className="relative z-10 w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl float-animation">
               <img src="./IMG/photo_2023-06-09_13-19-03.jpg" alt="Sherzodbek Haydarov" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-6 -right-6 w-full h-full bg-indigo-600/20 rounded-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
