import { motion } from "motion/react";
import { Cpu, Code, Zap, Globe, Smartphone, RefreshCw, Cloud, Layout } from "lucide-react";
import { cn } from "../lib/utils";
import { useLanguage } from "../context/LanguageContext";

export default function Services() {
  const { copy } = useLanguage();

  const services = [
    { ...copy.services.cards[0], icon: Cpu, color: "rubrix-blue" },
    { ...copy.services.cards[1], icon: Code, color: "rubrix-purple" },
    { ...copy.services.cards[2], icon: Zap, color: "rubrix-cyan" },
    { ...copy.services.cards[3], icon: Globe, color: "rubrix-orange" },
    { ...copy.services.cards[4], icon: Smartphone, color: "rubrix-pink" },
    { ...copy.services.cards[5], icon: RefreshCw, color: "rubrix-green" },
    { ...copy.services.cards[6], icon: Cloud, color: "rubrix-blue" },
    { ...copy.services.cards[7], icon: Layout, color: "rubrix-purple" },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            {copy.services.titleStart} <span className="text-gradient">{copy.services.titleHighlight}</span> {copy.services.titleEnd}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 max-w-2xl mx-auto text-lg dark:text-slate-300"
          >
            {copy.services.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-3xl glass border-slate-900/5 hover:border-slate-900/10 transition-all duration-300 dark:hover:border-white/20"
            >
              {/* Card Accent Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br from-slate-900/0 to-slate-900/[0.02] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm",
                service.color === "rubrix-blue" && "bg-rubrix-blue/10 text-rubrix-blue",
                service.color === "rubrix-purple" && "bg-rubrix-purple/10 text-rubrix-purple",
                service.color === "rubrix-cyan" && "bg-rubrix-cyan/10 text-rubrix-cyan",
                service.color === "rubrix-orange" && "bg-rubrix-orange/10 text-rubrix-orange",
                service.color === "rubrix-pink" && "bg-rubrix-pink/10 text-rubrix-pink",
                service.color === "rubrix-green" && "bg-rubrix-green/10 text-rubrix-green",
              )}>
                <service.icon size={22} />
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-rubrix-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed dark:text-slate-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
