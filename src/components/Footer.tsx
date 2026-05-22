import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, copy } = useLanguage();

  return (
    <footer className="pt-24 pb-12 bg-rubrix-dark border-t border-slate-900/5 dark:bg-slate-950 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Logo />
            <p className="text-slate-500 leading-relaxed text-sm dark:text-slate-400">
              {copy.footer.intro}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/rubrix-global"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition-all dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">{copy.footer.quickLinks}</h4>
            <ul className="space-y-4">
              {[
                { key: "services", href: "/#services" },
                { key: "about", href: "/#about" },
                { key: "whyUs", href: "/#why-us" },
                { key: "contact", href: "/#contact" },
              ].map((item) => (
                <li key={item.key}>
                  <Link to={item.href} className="text-slate-400 hover:text-rubrix-blue transition-colors text-sm dark:text-slate-500 dark:hover:text-rubrix-cyan">
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/learn" className="text-slate-400 hover:text-rubrix-blue transition-colors text-sm dark:text-slate-500 dark:hover:text-rubrix-cyan">
                  {copy.footer.learnPage}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">{copy.footer.servicesTitle}</h4>
            <ul className="space-y-4">
              {copy.services.cards.slice(0, 5).map((item) => (
                <li key={item.title}>
                  <Link to="/#services" className="text-slate-400 hover:text-rubrix-blue transition-colors text-sm dark:text-slate-500 dark:hover:text-rubrix-cyan">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">{copy.footer.contact}</h4>
            <ul className="space-y-4">
              <li className="text-sm text-slate-400 flex flex-col gap-1">
                <span className="text-slate-900 font-medium dark:text-slate-200">{copy.footer.headquarters}</span>
                {copy.contact.map.location}
              </li>
              <li className="text-sm text-slate-400 flex flex-col gap-1">
                <span className="text-slate-900 font-medium dark:text-slate-200">{copy.contact.labels.email}</span>
                admin@rubrixglobal.com
              </li>
              <li className="text-sm text-slate-400 flex flex-col gap-1">
                <span className="text-slate-900 font-medium dark:text-slate-200">{copy.contact.labels.phone}</span>
                <span>+91 83413 88406</span>
                <span>+91 76740 74921</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-300 uppercase tracking-widest dark:border-white/10 dark:text-slate-600">
          <p>© {currentYear} Rubrix Software Solutions LLP. {copy.footer.copyright}</p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-slate-900 transition-colors dark:hover:text-slate-200">
              {copy.footer.legalPrivacy}
            </Link>
            <Link to="/terms-of-service" className="hover:text-slate-900 transition-colors dark:hover:text-slate-200">
              {copy.footer.legalTerms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
