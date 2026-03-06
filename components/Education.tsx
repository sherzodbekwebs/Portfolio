
import React from 'react';
import { EDUCATION, EXPERIENCE } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Work & Education</h2>
        
        <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-0 md:before:left-1/2 before:w-px before:bg-slate-700">
          {/* Work Experience First */}
          {EXPERIENCE.map((exp, index) => (
            <div key={exp.company} className="relative flex flex-col md:flex-row gap-8">
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-green-500 rounded-full border-4 border-slate-900 -translate-x-2 z-10 top-0"></div>
              <div className="md:w-1/2 ml-8 md:ml-0 md:pr-12 md:text-right">
                <div className="p-8 rounded-3xl bg-slate-800/80 border border-green-500/30 shadow-xl shadow-green-500/5">
                  <span className="text-green-400 font-bold text-sm mb-2 block">{exp.period}</span>
                  <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                  <p className="text-slate-200 mb-4">{exp.company} (Current)</p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          ))}

          {/* Education Timeline */}
          {EDUCATION.map((edu, index) => (
            <div key={edu.title} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-indigo-600 rounded-full border-4 border-slate-900 -translate-x-2 z-10 top-0"></div>
              
              <div className="md:w-1/2 ml-8 md:ml-0">
                <div className={`p-8 rounded-3xl bg-slate-800 border border-slate-700 shadow-xl shadow-black/20 ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <span className="text-indigo-400 font-bold text-sm mb-2 block">{edu.period}</span>
                  <h3 className="text-xl font-bold mb-1">{edu.title}</h3>
                  <p className="text-slate-200 mb-4">{edu.institution}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
