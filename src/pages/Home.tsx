import { motion } from "motion/react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Contact from "../components/Contact";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { copy } = useLanguage();

  return (
    <main className="w-full">
      <Hero />
      
      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="w-20 h-20 bg-gradient-to-tr from-rubrix-blue to-rubrix-purple rounded-3xl mx-auto mb-8 blur-[1px] opacity-80" />
              <h2 className="text-4xl md:text-5xl font-bold mb-10">
                {copy.home.aboutTitleStart} <br />
                {copy.home.aboutTitleBreak} <span className="text-gradient">{copy.home.aboutTitleHighlight}</span>
              </h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-rubrix-blue to-rubrix-purple mx-auto mb-10 opacity-30" />
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light dark:text-slate-300"
            >
              {copy.home.aboutParagraph}
            </motion.p>
          </div>
        </div>
      </section>

      <Services />
      <WhyChooseUs />
      <Contact />
    </main>
  );
}
