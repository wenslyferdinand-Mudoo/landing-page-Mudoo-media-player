import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import AnimatedHamburger from "./AnimatedHamburger";

const LOGO =
  "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/8b1o08ol_logo.png";

/* -----------------------------------------------------------
   MagneticLink — desktop nav item with:
   - cursor-magnet (max ±4px)
   - animated underline gradient
   - hover lift (-2px) + subtle scale
   - gradient color shift on text
----------------------------------------------------------- */
const MagneticLink = ({ href, label, testId, isActive }) => {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 4;
    const len = Math.sqrt(dx * dx + dy * dy);
    const f = len > 0 ? Math.min(max, len * 0.25) / len : 0;
    setPos({ x: dx * f, y: dy * f });
  };

  const onLeave = () => {
    setHover(false);
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      data-testid={testId}
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{
        x: pos.x,
        y: pos.y - (hover ? 2 : 0),
        scale: hover ? 1.05 : 1,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="relative px-1 py-1 text-sm font-medium tracking-tight"
    >
      <motion.span
        animate={
          hover
            ? {
                backgroundImage:
                  "linear-gradient(90deg, #5EEAD4 0%, #60A5FA 35%, #A78BFA 70%, #F472B6 100%)",
                color: "transparent",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
              }
            : {
                color: isActive ? "#F8FAFC" : "#CBD5E1",
              }
        }
        transition={{ duration: 0.3 }}
        className="bg-clip-text"
      >
        {label}
      </motion.span>
      {/* Sliding underline */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{
          scaleX: hover || isActive ? 1 : 0,
          opacity: hover || isActive ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 -bottom-1 h-[2px] w-full origin-left rounded-full"
        style={{
          background:
            "linear-gradient(90deg, #5EEAD4, #60A5FA, #A78BFA, #F472B6)",
          boxShadow: "0 0 10px rgba(167,139,250,0.55)",
        }}
      />
    </motion.a>
  );
};

/* -----------------------------------------------------------
   Navigation — premium navbar with intelligent scroll
----------------------------------------------------------- */
const Navigation = () => {
  const { t, locale, setLocale, locales } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  // Intelligent scroll: hide on scroll-down past threshold, show on scroll-up
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
    const delta = latest - lastY.current;
    if (latest < 80) {
      setHidden(false);
    } else if (Math.abs(delta) > 8) {
      setHidden(delta > 0);
    }
    lastY.current = latest;
  });

  // Section spy
  useEffect(() => {
    const ids = ["features", "intelligence", "experience", "release", "download"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const current = locales.find((l) => l.code === locale) || locales[0];

  const links = [
    { href: "#features", id: "features", label: t("nav.features") },
    { href: "#intelligence", id: "intelligence", label: t("nav.intelligence") },
    { href: "#experience", id: "experience", label: t("nav.experience") },
    { href: "#download", id: "download", label: t("nav.download") },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{
          y: hidden ? -100 : 0,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        data-testid="nav-root"
        className={`fixed top-0 inset-x-0 z-50 transition-[padding] duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div
            animate={{
              backgroundColor: scrolled
                ? "rgba(10,10,14,0.72)"
                : "rgba(10,10,14,0.18)",
              borderColor: scrolled
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.04)",
              boxShadow: scrolled
                ? "0 12px 40px -12px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)"
                : "0 0 0 rgba(0,0,0,0)",
            }}
            transition={{ duration: 0.4 }}
            className="relative flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 backdrop-blur-2xl backdrop-saturate-150 border"
          >
            {/* Logo */}
            <motion.a
              href="#top"
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 16 }}
              className="flex items-center gap-2.5 group"
              data-testid="nav-logo"
            >
              <motion.img
                src={LOGO}
                alt="Mudoo"
                animate={{
                  filter: scrolled
                    ? "drop-shadow(0 0 18px rgba(167,139,250,0.55))"
                    : "drop-shadow(0 0 10px rgba(167,139,250,0.3))",
                }}
                className="w-9 h-9 rounded-lg"
              />
              <span className="font-display text-xl font-semibold tracking-tight text-white">
                Mudoo
              </span>
            </motion.a>

            {/* Desktop Links */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.map((l) => (
                <MagneticLink
                  key={l.href}
                  href={l.href}
                  label={l.label}
                  isActive={activeSection === l.id}
                  testId={`nav-link-${l.id}`}
                />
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

              <motion.a
                href="#download"
                data-testid="nav-cta-download"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="hidden md:inline-flex items-center gap-2 rounded-full text-sm font-medium px-4 py-2.5 bg-white text-black shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)] hover:shadow-[0_0_45px_-5px_rgba(167,139,250,0.7)]"
              >
                <Download className="w-4 h-4" />
                {t("nav.cta")}
              </motion.a>

              <div className="lg:hidden">
                <AnimatedHamburger
                  open={mobileOpen}
                  onToggle={() => setMobileOpen((v) => !v)}
                  testId="mobile-menu-toggle"
                  ariaLabel={mobileOpen ? "Close menu" : "Open menu"}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile fullscreen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-testid="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/85 backdrop-blur-2xl"
              onClick={() => setMobileOpen(false)}
            />

            {/* Content */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ delay: 0.05, type: "spring", stiffness: 250, damping: 24 }}
              className="relative h-full flex flex-col pt-28 px-7 pb-10"
            >
              <nav className="flex flex-col gap-2">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 200, damping: 20 }}
                    onClick={() => setMobileOpen(false)}
                    data-testid={`mobile-link-${l.id}`}
                    className="font-display text-4xl md:text-5xl font-semibold text-white py-3 tracking-tight relative group"
                  >
                    <span className="relative inline-block">
                      {l.label}
                      <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 group-hover:w-full transition-all duration-500 rounded-full" />
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-10 border-t border-white/10">
                <div className="flex items-center gap-2 mb-5">
                  {locales.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLocale(l.code); setMobileOpen(false); }}
                      data-testid={`locale-mobile-${l.code}`}
                      className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                        l.code === locale
                          ? "bg-white text-black"
                          : "text-slate-400 hover:text-white border border-white/10"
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
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-4 bg-white text-black font-semibold shadow-[0_0_40px_-10px_rgba(167,139,250,0.7)]"
                >
                  <Download className="w-4 h-4" />
                  {t("nav.cta")}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
