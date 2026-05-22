import { motion } from "motion/react";
import { BookOpen, Sparkles, GraduationCap, Clock, Layers, Users } from "lucide-react";
import { cn } from "../lib/utils";
import { useLanguage } from "../context/LanguageContext";

export default function Learn() {
  const { copy } = useLanguage();
  const modules = copy.learn.modules.map((module, index) => ({
    id: index + 1,
    title: module.title,
    duration: module.duration,
    level: module.level,
  }));

  return (
    <main className="pt-32 pb-24 bg-gradient-mesh min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Banner Section */}
        <section className="relative rounded-[3rem] overflow-hidden glass p-12 md:p-20 mb-20 border-slate-900/10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-rubrix-blue/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border-slate-900/10 text-rubrix-blue text-xs font-semibold mb-6 uppercase tracking-widest"
            >
              <GraduationCap size={14} />
              {copy.learn.bannerTag}
            </motion.div>
              
              <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              {copy.learn.titleStart} <span className="text-gradient">{copy.learn.titleHighlight}</span>
            </motion.h1>
              
              <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg mb-10 max-w-lg leading-relaxed dark:text-slate-300"
            >
              {copy.learn.subtitle}
            </motion.p>

              <div className="flex flex-wrap gap-6 mb-10">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-200">
                  <Layers size={18} className="text-rubrix-purple" />
                  <span className="font-semibold text-lg">{copy.learn.stats.modules}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-200">
                  <Clock size={18} className="text-rubrix-blue" />
                  <span className="font-semibold text-lg">{copy.learn.stats.hours}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-200">
                  <Users size={18} className="text-rubrix-pink" />
                  <span className="font-semibold text-lg">{copy.learn.stats.students}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rubrix-blue text-white rounded-lg text-sm font-bold uppercase tracking-wider hover-glow transition-all"
              >
                {copy.learn.cta}
              </motion.button>
            </div>

            <div className="hidden lg:block relative aspect-square">
               <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="w-full h-full glass-dark rounded-[3rem] border-white/10 p-4"
               >
                 <div className="w-full h-full bg-gradient-to-br from-rubrix-blue/20 to-rubrix-purple/20 rounded-[2rem] flex items-center justify-center relative overflow-hidden">
                    <Sparkles size={120} className="text-white animate-pulse" />
                    {/* Visual coding patterns */}
                    <div className="absolute inset-0 opacity-10 flex flex-col gap-4 p-8 overflow-hidden font-mono text-[10px]">
                      {Array(10).fill(0).map((_, i) => (
                        <div key={i} className="flex gap-2">
                           <span className="text-rubrix-blue">const</span>
                           <span className="text-rubrix-pink">ai_engine</span>
                           <span>=</span>
                           <span className="text-rubrix-purple">new Intelligence();</span>
                        </div>
                      ))}
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </section>

        {/* Course Content Section */}
        <div className="mb-20">
              <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
                <BookOpen size={30} className="text-rubrix-blue" />
                {copy.learn.curriculum}
              </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map((module, i) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group glass-dark p-6 rounded-2xl flex items-center justify-between hover:bg-slate-900/5 border-slate-900/5 transition-all cursor-pointer dark:hover:bg-white/10"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-xl bg-rubrix-blue/10 flex items-center justify-center font-bold text-rubrix-blue group-hover:bg-rubrix-blue group-hover:text-white transition-all">
                    {String(module.id).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 group-hover:text-slate-900 dark:text-slate-100 dark:group-hover:text-white">{module.title}</h3>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest dark:text-slate-500">{module.duration}</span>
                      <span className="text-[10px] text-rubrix-purple uppercase tracking-widest">{module.level}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Learning Outcomes */}
        <section className="w-full">
           <div className="glass p-10 md:p-16 rounded-[2.5rem] border-slate-900/10">
              <h3 className="text-3xl font-bold mb-8">{copy.learn.outcomesTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {copy.learn.outcomes.map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 text-slate-500 text-lg dark:text-slate-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-rubrix-blue flex-shrink-0 shadow-[0_0_10px_rgba(0,242,255,0.3)]" />
                    {item}
                  </motion.div>
                ))}
              </div>
           </div>
        </section>
      </div>
    </main>
  );
}
