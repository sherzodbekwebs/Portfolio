
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 rounded-[3rem] border border-indigo-500/20 p-8 md:p-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's build something <span className="text-indigo-400">great</span> together.</h2>
              <p className="text-xl text-slate-300 mb-12">
                I'm currently looking for new opportunities in Data Analysis and Development. If you have a question or just want to say hi, my inbox is always open.
              </p>
              
              <div className="space-y-6">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email Me</p>
                    <p className="font-semibold text-slate-200">{PERSONAL_INFO.email}</p>
                  </div>
                </a>
                
                <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Call Me</p>
                    <p className="font-semibold text-slate-200">{PERSONAL_INFO.phone}</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-slate-900/60 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-md">
               <h3 className="text-2xl font-bold mb-6">Social Connect</h3>
               <div className="grid grid-cols-2 gap-4">
                 <a href={PERSONAL_INFO.linkedin} target="_blank" className="flex items-center gap-3 p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors">
                   <span className="font-bold text-slate-300">LinkedIn</span>
                 </a>
                 <a href={PERSONAL_INFO.github} target="_blank" className="flex items-center gap-3 p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors">
                   <span className="font-bold text-slate-300">GitHub</span>
                 </a>
                 <a href={`https://t.me/${PERSONAL_INFO.telegram.replace('@', '')}`} target="_blank" className="flex items-center gap-3 p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors">
                   <span className="font-bold text-slate-300">Telegram</span>
                 </a>
               </div>
               
               <div className="mt-8 pt-8 border-t border-slate-700/50 text-center">
                  <p className="text-slate-500 text-sm">© 2025 Sherzodbek Haydarov. Built with React</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
