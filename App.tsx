
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-100 selection:bg-indigo-500/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="about" className="py-24 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8">Passionate about <br/>Data & Code.</h2>
                <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
                  <p>
                    I am a data analyst and full-stack developer with a deep passion for unlocking the stories hidden within complex datasets.
                  </p>
                  <p>
                    With specialized training from <strong>MAAB Academy</strong> and <strong>Najot Ta’lim</strong>, I bridge the worlds of heavy-duty data analysis and high-performance web development.
                  </p>
                  <p>
                    Whether it's building interactive Power BI dashboards for executive decision-making or developing scalable web platforms using Node.js and React, I focus on precision, performance, and user experience.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-8 rounded-3xl bg-slate-800 border border-slate-700 flex flex-col justify-center text-center">
                   <span className="text-4xl font-bold text-indigo-500 mb-2">3+</span>
                   <span className="text-slate-400 text-sm font-medium">Power BI Projects</span>
                 </div>
                 <div className="p-8 rounded-3xl bg-slate-800 border border-slate-700 flex flex-col justify-center text-center">
                   <span className="text-4xl font-bold text-blue-500 mb-2">2024</span>
                   <span className="text-slate-400 text-sm font-medium">Graduation Year</span>
                 </div>
                 <div className="p-8 rounded-3xl bg-slate-800 border border-slate-700 flex flex-col justify-center text-center">
                   <span className="text-4xl font-bold text-indigo-500 mb-2">99%</span>
                   <span className="text-slate-400 text-sm font-medium">Data Accuracy</span>
                 </div>
                 <div className="p-8 rounded-3xl bg-slate-800 border border-slate-700 flex flex-col justify-center text-center">
                   <span className="text-4xl font-bold text-blue-500 mb-2">2+</span>
                   <span className="text-slate-400 text-sm font-medium">Full Stack Apps</span>
                 </div>
              </div>
            </div>
          </div>
        </section>

        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* <AIChatbot /> */}

      <footer className="py-8 border-t border-slate-800 text-center">
        <p className="text-slate-500 text-sm">Made with ✨ by Sherzodbek</p>
      </footer>
    </div>
  );
};

export default App;
