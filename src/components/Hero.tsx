import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { copy } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-mesh">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-rubrix-blue/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-rubrix-purple/20 rounded-full blur-[120px] animate-pulse delay-700" />
      
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8"
          >
            {copy.hero.titleStart} <span className="text-gradient">{copy.hero.titleHighlight}</span> {copy.hero.titleEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-500 mb-10 leading-relaxed max-w-2xl dark:text-slate-300"
          >
            {copy.hero.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link 
              to="/#contact"
              className="px-8 py-4 bg-rubrix-blue text-white rounded-lg text-sm font-bold flex items-center gap-2 hover-glow transition-all uppercase tracking-wider"
            >
              {copy.hero.primaryCta}
              <ArrowRight size={18} />
            </Link>
            <Link 
              to="/#services"
              className="px-8 py-4 bg-transparent text-slate-900 border border-slate-900/10 rounded-lg text-sm font-bold hover:bg-slate-900/5 transition-all uppercase tracking-wider dark:text-slate-100 dark:border-white/15 dark:hover:bg-white/10"
            >
              {copy.hero.secondaryCta}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Hero Accent Graphics */}
      <div className="hidden lg:block absolute right-[-5%] top-1/2 -translate-y-1/2 w-[40%] aspect-square opacity-40">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="w-full h-full border-[1px] border-dashed border-slate-900/10 rounded-full flex items-center justify-center dark:border-white/10"
        >
          <div className="w-[80%] h-[80%] border-[1px] border-dashed border-slate-900/10 rounded-full flex items-center justify-center dark:border-white/10">
            <div className="w-[60%] h-[60%] border-[1px] border-slate-900/5 rounded-full bg-gradient-to-br from-rubrix-blue/5 to-rubrix-purple/5 backdrop-blur-3xl dark:border-white/10 dark:from-rubrix-blue/15 dark:to-rubrix-purple/15" />
          </div>
        </motion.div>
        
        {/* Animated small dots/particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -20, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3 + i, 
              repeat: Infinity, 
              delay: i * 0.5 
            }}
            className="absolute rounded-full"
            style={{
              width: 8 + i * 2,
              height: 8 + i * 2,
              background: i % 2 === 0 ? 'var(--color-rubrix-blue)' : 'var(--color-rubrix-purple)',
              top: `${20 + i * 15}%`,
              right: `${10 + (i % 3) * 20}%`,
              filter: 'blur(2px)'
            }}
          />
        ))}
      </div>
    </section>
  );
}
