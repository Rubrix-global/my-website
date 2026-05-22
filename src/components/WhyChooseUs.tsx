import { motion } from "motion/react";
import { CheckCircle2, TrendingUp, ShieldCheck, Zap, HeartHandshake, Rocket } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function WhyChooseUs() {
  const { copy } = useLanguage();

  const reasons = [
    { ...copy.why.reasons[0], icon: Rocket },
    { ...copy.why.reasons[1], icon: TrendingUp },
    { ...copy.why.reasons[2], icon: CheckCircle2 },
    { ...copy.why.reasons[3], icon: Zap },
    { ...copy.why.reasons[4], icon: HeartHandshake },
    { ...copy.why.reasons[5], icon: ShieldCheck },
  ];

  return (
    <section id="why-us" className="py-24 bg-slate-100/50 relative dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
            >
              {copy.why.titleStart} <br />
              <span className="text-gradient">{copy.why.titleHighlight}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 text-lg mb-10 dark:text-slate-300"
            >
              {copy.why.subtitle}
            </motion.p>

            <div className="space-y-4">
              {copy.why.bullets.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-rubrix-blue/20 flex items-center justify-center text-rubrix-blue">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl glass-dark border-slate-900/5 hover:bg-slate-900/5 transition-all dark:hover:bg-white/10"
              >
                <div className="w-10 h-10 rounded-lg bg-rubrix-blue flex items-center justify-center mb-4 shadow-lg shadow-rubrix-blue/20">
                  <reason.icon size={20} className="text-white" />
                </div>
                <h4 className="font-bold mb-2">{reason.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-300">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
