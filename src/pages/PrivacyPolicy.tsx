import { motion } from "motion/react";
import { ShieldCheck, Database, Mail, Lock, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PrivacyPolicy() {
  const { copy } = useLanguage();
  const sections = copy.privacy.sections;

  return (
    <main className="pt-32 pb-24 bg-gradient-mesh min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <section className="glass p-10 md:p-16 rounded-[2rem] border-slate-900/10 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border-slate-900/10 text-rubrix-blue text-xs font-semibold mb-6 uppercase tracking-widest">
            <ShieldCheck size={14} />
            {copy.privacy.tag}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {copy.privacy.title}
          </motion.h1>
          <p className="text-slate-500 text-lg leading-relaxed dark:text-slate-300 max-w-3xl">
            {copy.privacy.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-rubrix-blue" />
              {copy.privacy.metaLocation}
            </span>
            <span className="inline-flex items-center gap-2">
              <Database size={16} className="text-rubrix-purple" />
              {copy.privacy.metaService}
            </span>
          </div>
        </section>

        <div className="space-y-4">
          {sections.map((section) => (
            <section key={section.title} className="glass-dark p-6 md:p-8 rounded-2xl border-slate-900/5">
              <h2 className="text-2xl font-bold mb-3">{section.title}</h2>
              <p className="text-slate-500 leading-relaxed dark:text-slate-300">{section.body}</p>
            </section>
          ))}
        </div>

        <section className="mt-10 glass p-6 md:p-8 rounded-2xl border-slate-900/10">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
            <Lock size={20} className="text-rubrix-blue" />
            {copy.privacy.cookiesTitle}
          </h2>
          <p className="text-slate-500 leading-relaxed dark:text-slate-300">
            {copy.privacy.cookiesBody}
          </p>
          <p className="text-slate-400 text-sm mt-4">
            {copy.privacy.lastUpdated}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Mail size={16} className="text-rubrix-purple" />
            admin@rubrixglobal.com
          </div>
        </section>
      </div>
    </main>
  );
}
