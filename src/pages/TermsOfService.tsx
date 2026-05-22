import { motion } from "motion/react";
import { FileText, Shield, Scale, AlertTriangle, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function TermsOfService() {
  const { copy } = useLanguage();
  const sections = copy.terms.sections;

  return (
    <main className="pt-32 pb-24 bg-gradient-mesh min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <section className="glass p-10 md:p-16 rounded-[2rem] border-slate-900/10 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border-slate-900/10 text-rubrix-purple text-xs font-semibold mb-6 uppercase tracking-widest">
            <FileText size={14} />
            {copy.terms.tag}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {copy.terms.title}
          </motion.h1>
          <p className="text-slate-500 text-lg leading-relaxed dark:text-slate-300 max-w-3xl">
            {copy.terms.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-rubrix-blue" />
              {copy.terms.metaLocation}
            </span>
            <span className="inline-flex items-center gap-2">
              <Shield size={16} className="text-rubrix-purple" />
              {copy.terms.metaService}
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

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="glass p-6 md:p-8 rounded-2xl border-slate-900/10">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Scale size={20} className="text-rubrix-blue" />
              {copy.terms.governingLawTitle}
            </h2>
            <p className="text-slate-500 leading-relaxed dark:text-slate-300">
              {copy.terms.governingLawBody}
            </p>
          </div>
          <div className="glass p-6 md:p-8 rounded-2xl border-slate-900/10">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <AlertTriangle size={20} className="text-rubrix-purple" />
              {copy.terms.changesTitle}
            </h2>
            <p className="text-slate-500 leading-relaxed dark:text-slate-300">
              {copy.terms.changesBody}
            </p>
          </div>
        </section>

        <p className="text-slate-400 text-sm mt-6">
          {copy.terms.lastUpdated}
        </p>
      </div>
    </main>
  );
}
