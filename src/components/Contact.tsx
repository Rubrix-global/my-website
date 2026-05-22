import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessageKey, setStatusMessageKey] = useState<
    "configMissing" | "success" | "error" | "generalError" | ""
  >("");
  const [statusMessageText, setStatusMessageText] = useState("");
  const { copy } = useLanguage();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setStatusMessageKey("configMissing");
      setStatusMessageText("");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("botcheck")) {
      return;
    }

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("from_name", "Rubrix Website");
    formData.append("subject", `Rubrix Website: ${formData.get("subject") || "New contact request"}`);

    setStatus("submitting");
    setStatusMessageKey("");
    setStatusMessageText("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || copy.contact.status.generalError);
      }

      form.reset();
      setStatus("success");
      setStatusMessageKey("success");
      setStatusMessageText("");
    } catch (error) {
      setStatus("error");
      setStatusMessageKey("error");
      setStatusMessageText(error instanceof Error ? error.message : "");
    }
  };

  const statusMessage =
    statusMessageText ||
    (statusMessageKey ? copy.contact.status[statusMessageKey] : "");

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-8"
            >
              {copy.contact.titleStart} <br />
              <span className="text-gradient">{copy.contact.titleHighlight}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 text-lg mb-12 dark:text-slate-300"
            >
              {copy.contact.subtitle}
            </motion.p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-rubrix-blue transition-colors group-hover:bg-rubrix-blue group-hover:text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">{copy.contact.labels.phone}</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">+91 83413 88406</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">+91 76740 74921</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-rubrix-purple transition-colors group-hover:bg-rubrix-purple group-hover:text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">{copy.contact.labels.emailField}</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">admin@rubrixglobal.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-rubrix-pink transition-colors group-hover:bg-rubrix-pink group-hover:text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">{copy.contact.labels.location}</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{copy.contact.map.location}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[2.5rem] p-10 border-slate-900/5 shadow-2xl shadow-slate-200 dark:shadow-black/30"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-slate-500 ml-1">{copy.contact.labels.name}</label>
                  <input 
                    id="contact-name"
                    name="name"
                    type="text" 
                    placeholder={copy.contact.placeholders.name}
                    autoComplete="name"
                    required
                    className="w-full bg-slate-900/[0.03] border border-slate-900/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-rubrix-blue transition-colors dark:bg-white/[0.04] dark:border-white/10 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-sm font-semibold text-slate-500 ml-1">{copy.contact.labels.emailField}</label>
                  <input 
                    id="contact-email"
                    name="email"
                    type="email" 
                    placeholder={copy.contact.placeholders.email}
                    autoComplete="email"
                    required
                    className="w-full bg-slate-900/[0.03] border border-slate-900/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-rubrix-blue transition-colors dark:bg-white/[0.04] dark:border-white/10 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-sm font-semibold text-slate-500 ml-1">{copy.contact.labels.subject}</label>
                <input 
                  id="contact-subject"
                  name="subject"
                  type="text" 
                  placeholder={copy.contact.placeholders.subject}
                  required
                  className="w-full bg-slate-900/[0.03] border border-slate-900/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-rubrix-blue transition-colors dark:bg-white/[0.04] dark:border-white/10 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-slate-500 ml-1">{copy.contact.labels.message}</label>
                <textarea 
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder={copy.contact.placeholders.message}
                  required
                  className="w-full bg-slate-900/[0.03] border border-slate-900/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-rubrix-blue transition-colors resize-none dark:bg-white/[0.04] dark:border-white/10 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              {statusMessage && (
                <div
                  className={
                    status === "success"
                      ? "flex items-start gap-3 rounded-2xl border border-rubrix-green/30 bg-rubrix-green/10 px-5 py-4 text-sm font-medium text-slate-700 dark:text-slate-100"
                      : "flex items-start gap-3 rounded-2xl border border-rubrix-orange/30 bg-rubrix-orange/10 px-5 py-4 text-sm font-medium text-slate-700 dark:text-slate-100"
                  }
                  role="status"
                >
                  {status === "success" ? (
                    <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-rubrix-green" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-rubrix-orange" />
                  )}
                  {statusMessage}
                </div>
              )}
              <button 
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-5 bg-gradient-to-r from-rubrix-blue to-rubrix-purple rounded-2xl text-lg font-bold text-white flex items-center justify-center gap-3 hover-glow transition-all disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? copy.contact.status.sending : copy.contact.status.send}
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Map Placeholder */}
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="w-full h-80 rounded-[2.5rem] overflow-hidden glass border-slate-900/10 relative">
          <div className="absolute inset-0 bg-slate-200/50 flex flex-col items-center justify-center text-center p-6 dark:bg-slate-900/70">
             <MapPin size={48} className="text-rubrix-blue mb-4 animate-bounce" />
             <p className="text-xl font-bold mb-2">{copy.contact.map.title}</p>
             <p className="text-slate-500 dark:text-slate-300">{copy.contact.map.location}</p>
             <div className="mt-8 px-6 py-2 glass rounded-full text-sm font-medium">
                {copy.contact.map.button}
             </div>
          </div>
          {/* Animated map lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 1000 400">
             <path d="M0 100 Q 250 50 500 200 T 1000 150" fill="none" stroke="black" strokeWidth="1" />
             <path d="M0 300 Q 250 350 500 200 T 1000 350" fill="none" stroke="black" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
