import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const LOGO = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/8b1o08ol_logo.png";

const Navigation = () => {
  const { t, locale, setLocale, locales } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = locales.find((l) => l.code === locale) || locales[0];

  const links = [
    { href: "#features", label: t("nav.features") },
    { href: "#intelligence", label: t("nav.intelligence") },
    { href: "#experience", label: t("nav.experience") },
    { href: "#download", label: t("nav.download") },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      data-testid="nav-root"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all ${
            scrolled
              ? "glass-strong shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
              : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group" data-testid="nav-logo">
            <img
              src={LOGO}
              alt="Mudoo"
              className="w-9 h-9 rounded-lg drop-shadow-[0_0_16px_rgba(167,139,250,0.45)] group-hover:scale-110 transition-transform"
            />
            <span className="font-display text-xl font-semibold tracking-tight text-white">
              Mudoo
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.href.replace("#", "")}`}
                className="text-sm text-slate-300 hover:text-white transition-colors relative after:absolute after:left-0 after:bottom-[-6px] after:h-px after:w-0 hover:after:w-full after:bg-gradient-to-r after:from-teal-400 after:to-purple-400 after:transition-all"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 md:gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger
                data-testid="locale-trigger"
                className="hidden md:flex items-center gap-1.5 text-xs uppercase tracking-wider text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span>{current.flag}</span>
                <span>{current.code.toUpperCase()}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-[#0a0a0e]/95 backdrop-blur-xl border border-white/10 text-slate-200"
              >
                {locales.map((l) => (
                  <DropdownMenuItem
                    key={l.code}
                    data-testid={`locale-${l.code}`}
                    onClick={() => setLocale(l.code)}
                    className={`gap-2 cursor-pointer ${
                      l.code === locale ? "text-purple-300" : ""
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href="#download"
              data-testid="nav-cta-download"
              className="hidden md:inline-flex items-center gap-2 rounded-full text-sm font-medium px-4 py-2.5 bg-white text-black hover:bg-slate-200 transition-all shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)] hover:shadow-[0_0_45px_-5px_rgba(167,139,250,0.7)]"
            >
              <Download className="w-4 h-4" />
              {t("nav.cta")}
            </a>

            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-white"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            data-testid="mobile-menu"
            className="lg:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-lg text-slate-200 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <div className="border-t border-white/10 my-2" />
            <div className="flex items-center gap-2 px-3 py-2">
              {locales.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLocale(l.code)}
                  data-testid={`locale-mobile-${l.code}`}
                  className={`text-xs px-2 py-1 rounded-md ${
                    l.code === locale
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l.flag} {l.code.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              data-testid="mobile-cta-download"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 bg-white text-black font-medium"
            >
              <Download className="w-4 h-4" /> {t("nav.cta")}
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Navigation;
