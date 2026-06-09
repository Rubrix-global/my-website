import { useState, useEffect, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import Logo from "./Logo";
import { cn } from "../lib/utils";
import { useLanguage } from "../context/LanguageContext";

const navLinks = [
  { key: "home", href: "/" },
  { key: "services", href: "/#services" },
  { key: "about", href: "/#about" },
  { key: "whyUs", href: "/#why-us" },
  { key: "learn", href: "/learn" },
  { key: "contact", href: "/#contact" },
];

const scrollToHash = (hash: string) => {
  const id = decodeURIComponent(hash.replace("#", ""));
  const element = document.getElementById(id);

  if (!element) {
    return;
  }

  const navBar = document.querySelector("nav > div");
  const navOffset = (navBar?.getBoundingClientRect().height ?? 72) + 24;
  const top = element.getBoundingClientRect().top + window.scrollY - navOffset;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { t, copy, toggleLanguage, language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    root.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;

    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  useEffect(() => {
    if (location.hash) {
      const timeoutId = window.setTimeout(() => scrollToHash(location.hash), 120);
      return () => window.clearTimeout(timeoutId);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.hash]);

  const handleNavClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);

    if (!href.includes("#")) {
      return;
    }

    const [path, hash] = href.split("#");
    const targetPath = path || "/";
    const targetHash = `#${hash}`;

    if (location.pathname === targetPath && location.hash === targetHash) {
      event.preventDefault();
      window.setTimeout(() => scrollToHash(targetHash), 220);
    }
  };

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" onClick={closeMobileMenu}>
          <Logo />
        </Link>

        {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              onClick={handleNavClick(link.href)}
              className="text-[13px] font-medium uppercase tracking-[0.05em] text-slate-600 hover:text-rubrix-blue transition-colors dark:text-slate-300 dark:hover:text-rubrix-cyan"
            >
              {t(`nav.${link.key}`)}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex h-10 items-center gap-2 rounded-full border border-slate-900/10 bg-white/50 px-4 text-[13px] font-semibold uppercase tracking-wider text-slate-700 transition-all hover:border-rubrix-blue/40 hover:text-rubrix-blue dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-rubrix-cyan"
            aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Languages size={16} />
            {copy.nav.switchToArabic}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 bg-white/50 text-slate-700 transition-all hover:border-rubrix-blue/40 hover:text-rubrix-blue dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-rubrix-cyan"
            aria-label={isDark ? t("nav.lightMode") : t("nav.darkMode")}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link 
            to="/#contact"
            onClick={handleNavClick("/#contact")}
            className="px-6 py-2 bg-rubrix-blue text-white rounded font-bold text-[13px] uppercase tracking-wider hover-glow transition-all"
          >
            {t("nav.getStarted")}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-900 dark:text-slate-100"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark mt-4 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.href}
                  className="text-lg font-medium text-slate-700 dark:text-slate-200"
                  onClick={handleNavClick(link.href)}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded border border-slate-900/10 py-3 font-bold uppercase tracking-wider text-slate-700 transition-colors dark:border-white/10 dark:text-slate-200"
              >
                <Languages size={18} />
                {copy.nav.switchToArabic}
              </button>
              <Link 
                to="/#contact"
                className="mt-2 w-full py-3 bg-rubrix-blue text-white rounded font-bold uppercase tracking-wider text-center"
                onClick={handleNavClick("/#contact")}
              >
                {t("nav.getStarted")}
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-center gap-2 rounded border border-slate-900/10 py-3 font-bold uppercase tracking-wider text-slate-700 transition-colors dark:border-white/10 dark:text-slate-200"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                {isDark ? t("nav.lightMode") : t("nav.darkMode")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
